import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { EN } from "../js/en.js";
import { PROJECTS } from "../js/projects.js";
import { WORKS } from "../js/works.js";

const root = new URL("../", import.meta.url),
  html = await readFile(new URL("index.html", root), "utf8");
/** Every [Turkish, English] pair and every plain string inside a value. */
function strings(value, out = []) {
  if (typeof value === "string") out.push(value);
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

test("every text in index.html has an English version", () => {
  const keys = [...html.matchAll(/data-i18n(?:-label)?="(\w+)"/g)].map((m) => m[1]);
  assert.ok(keys.length > 40);
  assert.deepEqual(
    keys.filter((k) => !EN[k]),
    [],
  );
});

test("project ids are unique and complete entries have every part", () => {
  assert.equal(new Set(PROJECTS.map((p) => p.id)).size, PROJECTS.length);
  for (const p of PROJECTS.filter((x) => x.facts))
    for (const part of ["points", "steps", "spec", "links", "lead", "about"])
      assert.ok(p[part]?.length, `${p.id}.${part}`);
});

test("OLTVIA stays short on purpose", () => {
  assert.deepEqual(Object.keys(PROJECTS.find((p) => p.id === "oltvia")).sort(), [
    "about",
    "id",
    "lead",
    "logo",
    "name",
    "role",
    "state",
  ]);
});

test("every picture named in the content exists and screenshots are described in both languages", () => {
  const files = strings([PROJECTS, WORKS]).filter((s) => s.startsWith("/assets/"));
  assert.ok(files.length > 20);
  assert.deepEqual(
    files.filter((f) => !existsSync(new URL(`.${f}`, root))),
    [],
  );
  for (const p of PROJECTS)
    for (const [src, alt] of p.shots || []) assert.ok(alt?.[0].length > 20 && alt?.[1].length > 20, src);
});

test("links are https, mailto or a page of this site", () => {
  for (const item of [...PROJECTS, ...WORKS])
    for (const [, href] of item.links || [])
      for (const url of [href].flat()) assert.match(url, /^(https:\/\/|mailto:|\/)/);
});
