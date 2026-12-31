// Prepares everything that is generated: project and service text in the HTML, the English page, and cache versions.
// Run after changing index.html, anything in js/ or a stylesheet: node scripts/build.mjs
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { EN } from "../js/en.js";
import { PROJECTS } from "../js/projects.js";
import { WORKS } from "../js/works.js";
import { toEnglish } from "./english.mjs";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const write = (path, text) => writeFile(new URL(path, root), text);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The text of every card, for readers without JavaScript. js/main.js replaces it with the full cards. */
export function cards(lang) {
  const pick = (v) => esc(Array.isArray(v) ? v[lang === "en" ? 1 : 0] : v);
  const links = (list) => (list || []).map(([label, href]) => `<a href="${pick(href)}">${pick(label)}</a>`).join(" ");
  const projects = PROJECTS.map(
    (p) => `
      <article class="proj" id="p-${p.id}"><div class="proj__side"><h3>${esc(p.name)}</h3><p class="proj__meta">${pick(p.role)}</p><div class="proj__acts">${links(p.links)}</div></div><div class="proj__main"><p class="proj__lead">${pick(p.lead)}</p><p class="proj__about">${pick(p.about)}</p>${p.steps ? `<ul>${[...p.points, ...p.steps].map(([a, b]) => `<li>${pick(a)}: ${pick(b)}</li>`).join("")}</ul>` : ""}</div></article>`,
  );
  const works = WORKS.map(
    (w) => `
      <article class="work"><h3>${pick(w.name)}</h3><p class="work__price"><strong>${pick(w.price)}</strong> <span>${pick(w.note)}</span></p><p class="work__text">${pick(w.text)}</p>${w.terms ? `<p class="work__terms">${pick(w.terms)}</p>` : ""}<div class="proj__acts">${links(w.links)}</div></article>`,
  );
  return { projects: projects.join(""), works: works.join("") };
}

export function fill(html, lang) {
  for (const [name, text] of Object.entries(cards(lang))) {
    const slot = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`);
    if (!slot.test(html)) throw new Error(`index.html has no ${name} markers`);
    html = html.replace(slot, (_, a, b) => `${a}${text}\n    ${b}`);
  }
  return html;
}

/** One version for every script, stylesheet and the icon: a hash of what they contain. */
async function version() {
  const scripts = (await readdir(new URL("js/", root)))
    .filter((f) => f.endsWith(".js"))
    .sort()
    .map((f) => `js/${f}`);
  const files = [...scripts, "style.css", "sehir/town.css", "favicon.svg"],
    hash = createHash("sha256");
  for (const file of files) hash.update(file).update((await read(file)).replace(/\?v=\w+/g, "?v="));
  return { scripts, tag: hash.digest("hex").slice(0, 10) };
}

export async function build() {
  const { scripts, tag } = await version(),
    stamp = (text) => text.replace(/\?v=\w+/g, `?v=${tag}`);
  for (const file of [...scripts, "sehir/index.html", "yazi/rich-esitleme.html"])
    await write(file, stamp(await read(file)));
  const html = stamp(fill(await read("index.html"), "tr"));
  await write("index.html", html);
  await mkdir(new URL("en/", root), { recursive: true });
  await write("en/index.html", fill(toEnglish(html, EN), "en"));
  return tag;
}

if (process.argv[1] === new URL(import.meta.url).pathname) console.log(`Built, version ${await build()}`);
