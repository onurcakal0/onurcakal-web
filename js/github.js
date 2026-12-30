// Commit history: starts from data/github.json, then asks GitHub for everything pushed since.
const USER = "onurcakal0";
const API = "https://api.github.com";
const GRAPH = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;
const NOT_ME = /^(taha|claude|github-actions\[bot\])$/i;
const QUIET = new Set(["oltvia-new-proje"]); // counted, but messages are never shown
const CACHE_KEY = "gh-live-v2",
  CACHE_MS = 10 * 60 * 1000;
const DAY = 86400000,
  ISTANBUL = 3 * 3600000;

export const local = (iso) => new Date(Date.parse(iso) + ISTANBUL); // read with getUTC*
export const dayKey = (iso) => local(iso).toISOString().slice(0, 10);

async function json(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(9000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

export async function loadSnapshot() {
  const raw = await json("/data/github.json");
  return {
    generatedAt: raw.generatedAt,
    repos: raw.repos,
    commits: raw.commits.map(([date, repo, sha, message]) => ({ date, repo: raw.repos[repo].name, sha, message })),
    graph: {},
    live: false,
  };
}

function readCache() {
  try {
    const hit = JSON.parse(localStorage.getItem(CACHE_KEY));
    return hit && Date.now() - hit.at < CACHE_MS ? hit : null;
  } catch {
    return null;
  }
}

async function newCommits(since) {
  const repos = (await json(`${API}/users/${USER}/repos?per_page=100&sort=pushed`)).filter(
    (r) => !r.fork && r.pushed_at > since,
  );
  const lists = await Promise.all(
    repos
      .slice(0, 6)
      .map(async (r) =>
        (await json(`${API}/repos/${USER}/${r.name}/commits?per_page=100&since=${since}`))
          .filter((c) => !NOT_ME.test(c.commit.author.name))
          .map((c) => ({
            date: c.commit.author.date,
            repo: r.name,
            sha: c.sha.slice(0, 7),
            message: QUIET.has(r.name) ? "" : c.commit.message.split("\n")[0].slice(0, 110),
          })),
      ),
  );
  return lists.flat();
}

/** Adds everything newer than the snapshot. Returns a new object; `live` says whether GitHub answered. */
export async function goLive(snapshot) {
  let fresh = readCache();
  if (!fresh) {
    const [commits, graph] = await Promise.allSettled([newCommits(snapshot.generatedAt), json(GRAPH)]);
    if (commits.status === "rejected" && graph.status === "rejected") return snapshot;
    fresh = {
      at: Date.now(),
      live: commits.status === "fulfilled",
      commits: commits.value || [],
      graph: Object.fromEntries(
        (graph.value?.contributions || []).filter((d) => d.count).map((d) => [d.date, d.count]),
      ),
    };
    if (fresh.live)
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(fresh));
      } catch {
        /* storage is optional */
      }
  }
  const seen = new Set(snapshot.commits.map((c) => c.sha));
  const commits = [...fresh.commits.filter((c) => !seen.has(c.sha)), ...snapshot.commits].sort((a, b) =>
    a.date < b.date ? 1 : -1,
  );
  return { ...snapshot, commits, graph: fresh.graph, live: fresh.live, checkedAt: fresh.at };
}

/**
 * 53 Monday-first weeks ending today. A day counts its commits, or GitHub's own
 * contribution count when that is higher (pull requests, issues). Never the sum of both.
 */
export function calendar(data, repo = null) {
  const perDay = {};
  data.commits.forEach((c) => {
    if (!repo || c.repo === repo) {
      const k = dayKey(c.date);
      perDay[k] = (perDay[k] || 0) + 1;
    }
  });
  if (!repo) for (const k in data.graph) perDay[k] = Math.max(perDay[k] || 0, data.graph[k]);

  const today = Date.parse(dayKey(new Date().toISOString()));
  const monday = today - ((new Date(today).getUTCDay() + 6) % 7) * DAY;
  const weeks = [];
  for (let w = 52; w >= 0; w--) {
    const start = monday - w * 7 * DAY,
      days = [];
    for (let d = 0; d < 7; d++) {
      const t = start + d * DAY;
      if (t > today) break;
      const date = new Date(t).toISOString().slice(0, 10);
      days.push({ date, count: perDay[date] || 0 });
    }
    weeks.push({
      start: new Date(start).toISOString().slice(0, 10),
      days,
      count: days.reduce((s, d) => s + d.count, 0),
    });
  }
  return weeks;
}

export function hours(data, repo = null) {
  const out = Array(24).fill(0);
  data.commits.forEach((c) => {
    if (!repo || c.repo === repo) out[local(c.date).getUTCHours()]++;
  });
  return out;
}

export function perRepo(data) {
  const out = {};
  data.commits.forEach((c) => {
    out[c.repo] = (out[c.repo] || 0) + 1;
  });
  return Object.entries(out).sort((a, b) => b[1] - a[1]);
}

export function languages(data, repo) {
  const bytes = data.repos.find((r) => r.name === repo)?.languages || {};
  const total = Object.values(bytes).reduce((s, v) => s + v, 0);
  return Object.entries(bytes)
    .map(([name, v]) => ({ name, share: v / total }))
    .filter((l) => l.share >= 0.01)
    .sort((a, b) => b.share - a.share);
}
