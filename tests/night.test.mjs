import assert from "node:assert/strict";
import { test } from "node:test";
import { isFullMoon, isTheHour } from "../js/night.js";
import { noteText, toNotes } from "../scripts/visitor-notes.mjs";

const issue = (number, text, extra = {}) => ({
  number,
  user: { login: "ada" },
  created_at: "2026-12-30T10:00:00Z",
  body: `### Not / Note\n\n${text}`,
  ...extra,
});

test("full moons fall on known dates", () => {
  assert.ok(isFullMoon(Date.parse("2025-01-13T22:27:00Z")));
  assert.ok(isFullMoon(Date.parse("2026-03-03T11:38:00Z")));
  assert.ok(!isFullMoon(Date.parse("2025-01-29T12:36:00Z")));
});

test("00:42 lasts five minutes", () => {
  const at = (h, m) => isTheHour(new Date(2026, 0, 1, h, m));
  assert.deepEqual([at(0, 41), at(0, 42), at(0, 46), at(0, 47), at(12, 42)], [false, true, true, false, false]);
});

test("a note is one clean line of at most 140 characters", () => {
  assert.equal(noteText("### Not / Note\n\nSelam\u202e  \n hi "), "Selam hi");
  assert.equal([...noteText(`### Not\n\n${"ğ".repeat(300)}`)].length, 140);
  assert.equal(noteText("no form here"), "");
});

test("editing an approved note does not change it", () => {
  const known = [{ id: 1, name: "ada", text: "Selam", date: "2026-12-30" }];
  assert.equal(toNotes([issue(1, "changed")], known)[0].text, "Selam");
});

test("an edit between approval and the run is ignored", () => {
  const event = { action: "labeled", issue: issue(2, "approved text") };
  assert.equal(toNotes([issue(2, "swapped text")], [], event)[0].text, "approved text");
});

test("removing the label removes the note, and pull requests never count", () => {
  assert.deepEqual(toNotes([], [{ id: 1, text: "x" }]), []);
  assert.deepEqual(toNotes([issue(3, "x", { pull_request: {} })], []), []);
});
