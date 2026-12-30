// Writes data/notes.json from issues that carry the "pencere" label. Only someone with triage rights can add that label.
// A note is frozen when it is first approved: editing the issue later does not change what the site shows.
import { readFile, writeFile } from "node:fs/promises";

const REPO = process.env.GITHUB_REPOSITORY || "onurcakal0/onurcakal-web", file = new URL("../data/notes.json", import.meta.url);
const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-notes" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

/** The answer of the form's first field, on one line. */
export function noteText(body) {
  const answer = (body || "").replace(/\r/g, "").split(/^### .*$/m)[1] ?? "";
  return [...answer.replace(/[\p{Cc}\p{Cf}]/gu, " ").replace(/\s+/g, " ").trim()].slice(0, 140).join("");
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  const res = await fetch(`https://api.github.com/repos/${REPO}/issues?labels=pencere&state=all&sort=created&direction=desc&per_page=30`, { headers });
  if (!res.ok) throw new Error(`${res.status} issues`);
  const old = new Map(JSON.parse(await readFile(file, "utf8").catch(() => "[]")).map((n) => [n.id, n]));
  const notes = (await res.json()).filter((i) => !i.pull_request)
    .map((i) => old.get(i.number) || { id: i.number, name: i.user.login, text: noteText(i.body), date: i.created_at.slice(0, 10) })
    .filter((n) => n.text);
  await writeFile(file, JSON.stringify(notes));
  console.log(`${notes.length} notes`);
}
