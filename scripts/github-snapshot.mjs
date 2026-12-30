// Writes data/github.json: the commit history the site starts from before it goes live.
// Run: node scripts/github-snapshot.mjs   (set GITHUB_TOKEN to raise the 60 requests/hour limit)
import { writeFile } from "node:fs/promises";

const USER = "onurcakal0";
const NOT_ME = /^(taha|claude|github-actions\[bot\])$/i;
const QUIET = new Set(["oltvia-new-proje"]); // counted, but messages and languages are left out
const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-snapshot" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function get(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`${res.status} ${path}`);
  return res.json();
}

async function allCommits(repo) {
  const out = [];
  for (let page = 1; ; page++) {
    const batch = await get(`/repos/${USER}/${repo}/commits?per_page=100&page=${page}`);
    out.push(...batch);
    if (batch.length < 100) return out;
  }
}

const generatedAt = new Date().toISOString();
const list = (await get(`/users/${USER}/repos?per_page=100&sort=pushed`)).filter((r) => !r.fork);
const repos = await Promise.all(
  list.map(async (r) => ({
    name: r.name,
    languages: QUIET.has(r.name) ? {} : await get(`/repos/${USER}/${r.name}/languages`),
  })),
);
const commits = (
  await Promise.all(
    list.map(async (r, i) =>
      (await allCommits(r.name))
        .filter((c) => !NOT_ME.test(c.commit.author.name))
        .map((c) => [
          c.commit.author.date,
          i,
          c.sha.slice(0, 7),
          QUIET.has(r.name) ? "" : c.commit.message.split("\n")[0].slice(0, 110),
        ]),
    ),
  )
)
  .flat()
  .sort((a, b) => (a[0] < b[0] ? 1 : -1));

await writeFile(new URL("../data/github.json", import.meta.url), JSON.stringify({ generatedAt, repos, commits }));
console.log(`${commits.length} commits, ${repos.length} repos`);
