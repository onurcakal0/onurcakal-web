// Prints the one-page CV to assets/cv-mustafa-onur-cakal-{tr,en}.pdf with Google Chrome.
// Edit the text below, then run: node scripts/build-cv.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const EMAIL = "musonur2007@gmail.com";
const LINKS = ["onurcakal.com", "github.com/onurcakal0", "linkedin.com/in/onurcakal"];
const CV = {
  tr: {
    role: "Yazılım Geliştirici ve Kurucu",
    place: "İstanbul",
    intro:
      "Yazılım mühendisliği öğrencisiyim ve kendi ürünlerimi kuruyorum. Mimariyi, arayüzü ve yayını kendim yürütüyorum.",
    heads: ["Projeler", "Teknolojiler", "Eğitim"],
    projects: [
      [
        "HangiEasy",
        "Kurucu ve geliştirici",
        "hangieasy.com",
        "15'ten fazla oyun modu olan bilgi yarışması ve turnuva sitesi. Socket.IO ile canlı odalar, haftalık lig, hız sınırı ve CSRF koruması, GitHub Actions ile dağıtım ve zamanlanmış işler.",
        "Python, Flask, SQLAlchemy, PostgreSQL, Socket.IO",
      ],
      ["OLTVIA", "Kurucu ortak", "", "Yapay zekâ destekli yeni nesil eğitim platformu. Geliştiriliyor.", ""],
      [
        "Ev Kıraathanesi",
        "Tek başıma",
        "hangieasy.com/kiraathane",
        "3B Pişti ve 101 Okey, Mac'te ve tarayıcıda. Kurallar sahneden ayrı yazıldı, testler 4.000 Pişti oyunu ve 800 Okey eli oynatır.",
        "Swift, SwiftUI, SceneKit, TypeScript, Three.js",
      ],
      [
        "Rich",
        "Tek başıma, yapay zekâ desteğiyle",
        "github.com/onurcakal0/rich-personal-tracking-app",
        "Mac ve iPhone için kişisel takip uygulaması. Cihazlar sunucu olmadan, yerel ağda TLS üzerinden eşitlenir.",
        "React, TypeScript, Swift, Bonjour",
      ],
      [
        "Hangi Hikaye",
        "Tek başıma",
        "youtube.com/@HangiHikaye0",
        "Dizi bölümünü yazan, seslendiren, çizen ve yayınlayan otomasyon. Günde iki bölüm.",
        "TypeScript, Remotion, React, Claude, ElevenLabs",
      ],
      [
        "Komplike Futbol",
        "Üretim hattı",
        "hangieasy.com/komplike-futbol",
        "Maç verisini seslendirilmiş dikey videoya çeviren altı adımlı üretim hattı ve ekip paneli.",
        "TypeScript, Remotion, Python, Flask, Zod",
      ],
      [
        "Gate Academy",
        "Müşteri işi",
        "gateacademy.study",
        "Bakü'deki tasarım akademisi için kaydırdıkça ilerleyen tanıtım sitesi.",
        "JavaScript, GSAP, WebGL",
      ],
    ],
    skills: [
      ["Diller", "Python, TypeScript, JavaScript, Swift, C, C++"],
      ["Backend ve veri", "Flask, SQLAlchemy, PostgreSQL, SQLite, Supabase, Socket.IO"],
      ["Arayüz", "React, HTML, CSS, GSAP, WebGL, Three.js, SwiftUI"],
      ["Yayın", "Git, GitHub Actions, Render, Cloudflare R2"],
    ],
    education: [
      ["Doğuş Üniversitesi", "Yazılım Mühendisliği, lisans, devam ediyor"],
      ["42 İstanbul", "Havuz (Piscine), 2026"],
      ["Udemy", "C ve C++ Programlama; HTML, CSS ve JavaScript"],
    ],
  },
  en: {
    role: "Software Developer and Founder",
    place: "Istanbul",
    intro:
      "Software engineering student building my own products. I handle the architecture, the interface and the release myself.",
    heads: ["Projects", "Technologies", "Education"],
    projects: [
      [
        "HangiEasy",
        "Founder and developer",
        "hangieasy.com",
        "A quiz and tournament site with more than 15 game modes. Live rooms over Socket.IO, a weekly league, rate limiting and CSRF protection, with deploys and scheduled jobs on GitHub Actions.",
        "Python, Flask, SQLAlchemy, PostgreSQL, Socket.IO",
      ],
      ["OLTVIA", "Co-founder", "", "A next-generation education platform with AI. In development.", ""],
      [
        "Ev Kıraathanesi",
        "Solo",
        "hangieasy.com/kiraathane",
        "3D Pişti and 101 Okey, on the Mac and in the browser. The rules are separate from the scene, and tests play 4,000 Pişti games and 800 Okey hands.",
        "Swift, SwiftUI, SceneKit, TypeScript, Three.js",
      ],
      [
        "Rich",
        "Solo, with AI assistance",
        "github.com/onurcakal0/rich-personal-tracking-app",
        "A personal tracking app for Mac and iPhone. The devices sync over TLS on the local network, without a server.",
        "React, TypeScript, Swift, Bonjour",
      ],
      [
        "Hangi Hikaye",
        "Solo",
        "youtube.com/@HangiHikaye0",
        "A pipeline that writes, voices, draws and publishes a series. Two episodes a day.",
        "TypeScript, Remotion, React, Claude, ElevenLabs",
      ],
      [
        "Komplike Futbol",
        "Production pipeline",
        "hangieasy.com/komplike-futbol",
        "A six-step pipeline and team panel that turn match data into voiced vertical videos.",
        "TypeScript, Remotion, Python, Flask, Zod",
      ],
      [
        "Gate Academy",
        "Client work",
        "gateacademy.study",
        "A scroll-driven site for a design academy in Baku.",
        "JavaScript, GSAP, WebGL",
      ],
    ],
    skills: [
      ["Languages", "Python, TypeScript, JavaScript, Swift, C, C++"],
      ["Backend and data", "Flask, SQLAlchemy, PostgreSQL, SQLite, Supabase, Socket.IO"],
      ["Interface", "React, HTML, CSS, GSAP, WebGL, Three.js, SwiftUI"],
      ["Delivery", "Git, GitHub Actions, Render, Cloudflare R2"],
    ],
    education: [
      ["Doğuş University", "Software Engineering, bachelor's, in progress"],
      ["42 Istanbul", "Piscine, 2026"],
      ["Udemy", "C and C++ Programming; HTML, CSS and JavaScript"],
    ],
  },
};

const link = (u) => `<a href="https://${u}">${u}</a>`;
const page = (
  lang,
  c,
) => `<!DOCTYPE html><html lang="${lang}"><meta charset="utf-8"><title>Mustafa Onur Çakal, CV</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Handjet:wght@600&family=Instrument+Sans:wght@400;600&display=block">
<style>
@page { size: A4; margin: 13mm 16mm; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font: 400 9.6pt/1.42 "Instrument Sans", sans-serif; color: #0d1b24; }
a { color: inherit; text-decoration: none; }
h1 { font: 600 34pt/.9 Handjet, monospace; }
.role { font-weight: 600; font-size: 12pt; margin-top: 5pt; }
.links { color: #475a65; margin-top: 2pt; }
.intro { font-size: 10.5pt; margin-top: 8pt; max-width: 150mm; }
h2 { font-size: 12.5pt; font-weight: 600; color: #a81f63; margin: 13pt 0 3pt; }
.p { padding: 5pt 0; border-top: .6pt solid #cfd9dc; break-inside: avoid; }
.top { display: flex; justify-content: space-between; gap: 10pt; }
.top span, .tech { color: #475a65; }
h3 { font-size: 10.5pt; font-weight: 600; display: inline; }
dl div { display: grid; grid-template-columns: 36mm 1fr; padding: 1.5pt 0; }
dt { font-weight: 600; }
</style>
<h1>Mustafa Onur Çakal</h1><p class="role">${c.role}</p><p class="links">${[c.place, `<a href="mailto:${EMAIL}">${EMAIL}</a>`, ...LINKS.map(link)].join(" &nbsp; ")}</p><p class="intro">${c.intro}</p>
<h2>${c.heads[0]}</h2>${c.projects.map(([n, role, url, text, tech]) => `<div class="p"><div class="top"><div><h3>${n}</h3> &nbsp;<span>${role}</span></div><span>${url ? link(url) : ""}</span></div><p>${text}</p>${tech ? `<p class="tech">${tech}</p>` : ""}</div>`).join("")}
<h2>${c.heads[1]}</h2><dl>${c.skills.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
<h2>${c.heads[2]}</h2><dl>${c.education.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></html>`;

const tmp = mkdtempSync(join(tmpdir(), "cv-"));
for (const [lang, c] of Object.entries(CV)) {
  const src = join(tmp, `${lang}.html`),
    out = fileURLToPath(new URL(`../assets/cv-mustafa-onur-cakal-${lang}.pdf`, import.meta.url));
  writeFileSync(src, page(lang, c));
  execFileSync(
    CHROME,
    [
      "--headless",
      "--disable-gpu",
      `--user-data-dir=${join(tmp, "profile")}`,
      "--no-pdf-header-footer",
      "--virtual-time-budget=8000",
      `--print-to-pdf=${out}`,
      `file://${src}`,
    ],
    { stdio: "ignore", timeout: 40000 },
  );
  console.log(out);
}
rmSync(tmp, { recursive: true, force: true });
