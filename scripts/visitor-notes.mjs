// Writes data/notes.json from issues that carry the "pencere" label. Only someone with triage rights can add that label.
// A note is frozen when it is first approved: editing the issue later does not change what the site shows.
import { readFile, writeFile } from "node:fs/promises";

const REPO = process.env.GITHUB_REPOSITORY || "onurcakal0/onurcakal-web",
  file = new URL("../data/notes.json", import.meta.url);
const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-notes" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

/** The answer of the form's first field, on one line. */
export function noteText(body) {
  const answer = (body || "").replace(/\r/g, "").split(/^### .*$/m)[1] ?? "";
  return [
    ...answer
      .replace(/[\p{Cc}\p{Cf}]/gu, " ")
      .replace(/\s+/g, " ")
      .trim(),
  ]
    .slice(0, 140)
    .join("");
}

/**
 * Approved issues as notes, newest first. `known` are the notes already published and win over the issue's current text.
 * `event` is the GitHub event that started the run: its copy of the body is the text as it was when the label was added,
 * so an edit made between approval and this run is ignored.
 */
export function toNotes(issues, known, event) {
  const old = new Map(known.map((n) => [n.id, n]));
  const approved = event?.action === "labeled" ? event.issue : null;
  return issues
    .filter((i) => !i.pull_request)
    .map(
      (i) =>
        old.get(i.number) || {
          id: i.number,
          name: i.user.login,
          text: noteText(i.number === approved?.number ? approved.body : i.body),
          date: i.created_at.slice(0, 10),
        },
    )
    .filter((n) => n.text);
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const res = await fetch(
    `https://api.github.com/repos/${REPO}/issues?labels=pencere&state=all&sort=created&direction=desc&per_page=30`,
    { headers },
  );
  if (!res.ok) throw new Error(`${res.status} issues`);
  const event =
    process.env.GITHUB_EVENT_NAME === "issues"
      ? JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, "utf8"))
      : null;
  const notes = toNotes(await res.json(), JSON.parse(await readFile(file, "utf8").catch(() => "[]")), event);
  await writeFile(file, JSON.stringify(notes));
  console.log(`${notes.length} notes`);
}
