import assert from "node:assert/strict";
import { test } from "node:test";
import { calendar, dayKey, hours, languages, perRepo } from "../js/github.js";

const day = 86400000,
  ago = (n) => new Date(Date.now() - n * day).toISOString();
const data = (commits, graph = {}) => ({ commits, graph, repos: [] });
const count = (weeks) => weeks.reduce((sum, w) => sum + w.count, 0);

test("a late evening commit belongs to the next day in Istanbul", () => {
  assert.equal(dayKey("2026-06-10T20:59:00Z"), "2026-06-10");
  assert.equal(dayKey("2026-06-10T21:00:00Z"), "2026-06-11");
});

test("the calendar has 53 weeks that start on Monday and end today", () => {
  const weeks = calendar(data([]));
  assert.equal(weeks.length, 53);
  assert.ok(weeks.every((w) => new Date(w.start).getUTCDay() === 1));
  assert.equal(weeks.at(-1).days.at(-1).date, dayKey(new Date().toISOString()));
});

test("a day shows its commits or GitHub's count, whichever is higher, never both", () => {
  const date = ago(3),
    key = dayKey(date),
    commits = [
      { date, repo: "a" },
      { date, repo: "b" },
    ];
  assert.equal(count(calendar(data(commits, { [key]: 5 }))), 5);
  assert.equal(count(calendar(data(commits, { [key]: 1 }))), 2);
});

test("filtering by repository ignores GitHub's own count", () => {
  const date = ago(3);
  assert.equal(count(calendar(data([{ date, repo: "a" }], { [dayKey(date)]: 9 }), "a")), 1);
});

test("hours are counted in Istanbul time", () => {
  assert.equal(hours(data([{ date: "2026-06-10T22:30:00Z", repo: "a" }]))[1], 1);
});

test("repositories are sorted by commits and tiny languages are dropped", () => {
  assert.deepEqual(perRepo(data([{ repo: "a" }, { repo: "b" }, { repo: "b" }])), [
    ["b", 2],
    ["a", 1],
  ]);
  const list = languages({ repos: [{ name: "a", languages: { Swift: 990, Shell: 5, CSS: 305 } }] }, "a");
  assert.deepEqual(
    list.map((l) => l.name),
    ["Swift", "CSS"],
  );
});
