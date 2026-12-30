import { EN } from "./en.js?v=c8d261d891";
import { createCity, istanbulNow } from "./city.js?v=c8d261d891";
import {
  addScene,
  drawScenes,
  refreshScenes,
  createStreet,
  createRoofs,
  createFerryLine,
  playHorn,
} from "./scenes.js?v=c8d261d891";
import { createWorkshop, createCluster, createCabin } from "./rooms.js?v=c8d261d891";
import {
  LIGHTS,
  night,
  onNight,
  hasLight,
  allLit,
  findLight,
  moveCat,
  isFullMoon,
  isTheHour,
} from "./night.js?v=c8d261d891";
import { toggleSound, setPlace, chime } from "./sound.js?v=c8d261d891";
import { istanbulSky } from "./weather.js?v=c8d261d891";
import { createLab } from "./lab.js?v=c8d261d891";
import { moment } from "./moments.js?v=c8d261d891";
import { PROJECTS } from "./projects.js?v=c8d261d891";
import { WORKS } from "./works.js?v=c8d261d891";
import { createTerminal } from "./terminal.js?v=c8d261d891";
import { loadSnapshot, goLive, calendar, hours, perRepo, languages, dayKey } from "./github.js?v=c8d261d891";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
let still = root.classList.contains("still"),
  brief = root.classList.contains("brief"); // both set in <head>
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const store = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* optional */
    }
  },
};
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};

/* ---------- language ---------- */
const TR = { title: document.title, description: $('meta[name="description"]').content };
$$("[data-i18n]").forEach((n) => {
  TR[n.dataset.i18n] = n.textContent;
});
$$("[data-i18n-label]").forEach((n) => {
  TR[n.dataset.i18nLabel] = n.getAttribute("aria-label");
});
if ($("#tr")) Object.assign(TR, JSON.parse($("#tr").textContent)); // /en/ carries the Turkish text
let lang = location.pathname.startsWith("/en")
  ? "en"
  : new URLSearchParams(location.search).get("lang") || store.get("lang") || "tr";
if (lang !== "en") lang = "tr";
const t = (tr, en) => (lang === "tr" ? tr : en);
const pick = (v) => (Array.isArray(v) ? v[lang === "tr" ? 0 : 1] : v);
const dateText = (key, opts = { day: "numeric", month: "long" }) =>
  new Intl.DateTimeFormat(lang, { ...opts, timeZone: "UTC" }).format(new Date(`${key}T00:00:00Z`));

/* ---------- content ---------- */
const SKILLS = [
  [
    ["Arayüz", "Interface"],
    ["JavaScript", "TypeScript", "React", "GSAP", "WebGL"],
    ["gate", "hangihikaye", "rich"],
  ],
  [
    ["Backend", "Backend"],
    ["Python", "Flask", "SQLAlchemy"],
    ["hangieasy", "komplike"],
  ],
  [["Veri", "Data"], ["PostgreSQL", "SQLite", "Supabase"], ["hangieasy"]],
  [["Gerçek zamanlı", "Real time"], ["WebSocket", "Socket.IO", "Web Push"], ["hangieasy"]],
  [["Güvenlik", "Security"], [["hız sınırı", "rate limiting"], "CSRF"], ["hangieasy"]],
  [
    ["Video ve yapay zekâ", "Video and AI"],
    ["Remotion", "ElevenLabs", "Claude", "Gemini", "Zod"],
    ["hangihikaye", "komplike"],
  ],
  [
    ["Masaüstü ve 3B oyun", "Desktop and 3D games"],
    ["Swift", "SwiftUI", "SceneKit", "Three.js"],
    ["evkiraathanesi", "rich"],
  ],
  [
    ["Yayın", "Delivery"],
    ["GitHub Actions", "Render", "Cloudflare R2"],
    ["hangieasy", "hangihikaye"],
  ],
  [["Ayrıca", "Also"], ["FastAPI", "Next.js", "Tailwind", "Redis", "Docker", "JWT"], []],
  [
    ["Temel", "Foundations"],
    ["C", "C++", "Raylib", "Git"],
    [],
    ["C++ matris aracı", "C++ matrix tool", "https://github.com/onurcakal0/cpp-matris-sekil-bastirma"],
  ],
];
const WAY = [
  [
    ["İhtiyaç", "Need"],
    ["İhtiyacı netleştiririm", "I pin down the need"],
    [
      "Pazarın neye ihtiyacı olduğunu ve projenin nasıl değer üreteceğini yazarım.",
      "I write down what the market needs and how the project will create value.",
    ],
  ],
  [
    ["Mimari", "Design"],
    ["Mimariyi seçerim", "I choose the architecture"],
    [
      "Ölçeğe uygun araçları belirler, veritabanı ve güvenliği en baştan kurarım.",
      "I pick tools that fit the scale and set up the database and security from the start.",
    ],
  ],
  [
    ["Kimlik", "Brand"],
    ["Markayı çizerim", "I shape the brand"],
    [
      "Logo, arayüz ve marka tescili de işin parçası.",
      "The logo, the interface and trademark filing are part of the job.",
    ],
  ],
  [
    ["Üretim", "Build"],
    ["Geliştirir ve otomatikleştiririm", "I build and automate"],
    [
      "Tekrarlayan her işi betiğe çeviririm. Video hatlarım böyle doğdu.",
      "I turn every repeated task into a script. That is how my video pipelines began.",
    ],
  ],
  [
    ["Test", "Test"],
    ["Uç durumlarda denerim", "I test the edge cases"],
    [
      "42 İstanbul havuzundan kalan alışkanlık: kırılana kadar dener, sonra düzeltirim.",
      "A habit from the 42 Istanbul piscine: I push until it breaks, then fix it.",
    ],
  ],
];

let data = null,
  repoFilter = null;

/* ---------- headings that rise word by word ---------- */
const seen = new IntersectionObserver(
  (list) =>
    list.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        seen.unobserve(e.target);
      }
    }),
  { rootMargin: "0px 0px -12% 0px" },
);
function split(node) {
  const words = node.textContent.trim().split(/\s+/);
  node.replaceChildren(
    ...words.flatMap((w, i) => {
      const s = el("span", { textContent: w });
      s.style.setProperty("--i", i);
      const o = el("span", { className: "w" }, s);
      return i ? [" ", o] : [o];
    }),
  );
}
const watch = (r = document) =>
  $$("[data-split], [data-in]", r).forEach((n) => {
    if (!n.classList.contains("in")) seen.observe(n);
  });

/* ---------- projects ---------- */
const langBar = (repo) => {
  const list = data ? languages(data, repo) : [];
  if (!list.length) return "";
  const bar = el("div", { className: "langs" }),
    track = el("div", { className: "langs__bar" });
  track.setAttribute("aria-hidden", "true");
  list.forEach((l, i) => {
    const s = el("i");
    s.style.flexGrow = l.share;
    s.style.opacity = [1, 0.55, 0.32, 0.2, 0.14][i] || 0.1;
    track.append(s);
  });
  bar.append(
    track,
    el("p", {
      textContent: list
        .slice(0, 3)
        .map((l) => `${l.name} ${lang === "tr" ? "%" : ""}${Math.round(l.share * 100)}${lang === "tr" ? "" : "%"}`)
        .join(", "),
    }),
  );
  return bar;
};
const outLink = (label, href, cls = "") =>
  el("a", {
    textContent: label,
    href,
    className: cls,
    ...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}),
  });

const block = (title, items, ordered) => {
  const list = el(
    ordered ? "ol" : "ul",
    { className: `cells${ordered ? " cells--steps" : ""}` },
    ...items.map(([a, b, code]) => {
      const li = el("li", {}, el("h5", { textContent: pick(a) }), el("p", { textContent: pick(b) }));
      if (code) {
        const link = outLink(t("Kodu gör", "See the code"), code, "proj__link cells__code");
        link.setAttribute("aria-label", `${link.textContent}: ${pick(a)}`);
        li.append(link);
      }
      return li;
    }),
  );
  return el("section", { className: "proj__block" }, el("h4", { textContent: pick(title) }), list);
};
function renderProjects() {
  const old = $$(".proj").map((n) => [n.classList.contains("in"), !!$("details", n)?.open]);
  $("#project-list").replaceChildren(
    ...PROJECTS.map((p, i) => {
      const side = el(
        "div",
        { className: "proj__side" },
        el("img", {
          className: "proj__logo",
          src: p.logo,
          alt: `${p.name} logo`,
          width: 560,
          height: 560,
          loading: "lazy",
          decoding: "async",
        }),
        el(
          "div",
          {},
          el("h3", { textContent: p.name, tabIndex: -1 }),
          el("p", { className: "proj__meta", textContent: pick(p.role) }),
          el("p", { className: "proj__meta proj__state", textContent: pick(p.state) }),
        ),
        p.links
          ? el(
              "div",
              { className: "proj__acts" },
              ...p.links.map(([a, href], k) => outLink(pick(a), href, k ? "proj__link" : "btn btn--line")),
            )
          : "",
      );
      const main = el(
        "div",
        { className: "proj__main" },
        el("p", { className: "proj__lead", textContent: pick(p.lead) }),
        el("p", { className: "proj__about", textContent: pick(p.about) }),
      );
      if (p.cover)
        main.append(
          el("img", {
            className: "proj__cover",
            src: p.cover,
            width: 1600,
            height: 900,
            loading: "lazy",
            decoding: "async",
            alt: pick(p.coverAlt),
          }),
        );
      const node = el(
        "article",
        { className: `proj proj--${p.id}${old[i]?.[0] ? " in" : ""}`, id: `p-${p.id}` },
        side,
        main,
      );
      node.dataset.in = "";
      if (!p.facts) {
        main.append(
          el("p", {
            className: "shutter",
            textContent: t("Kepenk kapalı, içeride çalışıyoruz.", "The shutter is down. We are working inside."),
          }),
        );
        return node;
      } // short entry
      const facts = el(
        "dl",
        { className: "facts" },
        ...p.facts.map(([v, l]) => el("div", {}, el("dt", { textContent: pick(l) }), el("dd", { textContent: v }))),
      );
      const blocks = [block(p.pointsTitle, p.points), block(p.stepsTitle, p.steps, p.ordered)];
      main.append(facts, moment(p.id, lang), ...(p.ordered ? blocks.reverse() : blocks));
      if (p.shots)
        main.append(
          el(
            "div",
            {
              className: `shots${{ 1: " shots--one", 3: " shots--three" }[p.shots.length] || ""}${p.tall ? " shots--tall" : ""}`,
            },
            ...p.shots.map(([src, alt]) => el("img", { src, loading: "lazy", decoding: "async", alt: pick(alt) })),
          ),
        );
      const spec = el(
        "dl",
        { className: "spec" },
        ...p.spec.map(([a, b]) =>
          el("div", {}, el("dt", { textContent: pick(a) }), el("dd", { textContent: pick(b) })),
        ),
      );
      const more = el(
        "details",
        { className: "proj__spec", open: !!old[i]?.[1] },
        el("summary", { textContent: t("Kullanılan teknolojiler", "Tech stack") }),
        spec,
        el("div", { className: "proj__langs" }),
      );
      main.append(more);
      return node;
    }),
  );
  fillProjects();
  watch($("#project-list"));
}
/** Puts GitHub numbers into cards that already exist, so new data never interrupts someone using one. */
function fillProjects() {
  if (!data) return;
  const counts = Object.fromEntries(perRepo(data));
  PROJECTS.forEach((p) => {
    const card = $(`#p-${p.id}`),
      n = counts[p.repo],
      langs = $(".proj__langs", card);
    $(".proj__state", card).textContent = [pick(p.state), n ? nCommits(n) : ""].filter(Boolean).join(", ");
    if (langs && !p.hideLanguages) langs.replaceChildren(langBar(p.repo));
  });
}
function openProject(id) {
  const node = $(`#p-${id}`);
  if (!node) return;
  const more = $("details", node);
  if (more) more.open = true;
  node.scrollIntoView({ behavior: still ? "auto" : "smooth" });
}
/** The shop door opens, its light fills the screen, and the project is on the other side. */
async function enterShop(button, id) {
  const land = () => {
    const node = $(`#p-${id}`);
    node.scrollIntoView({ behavior: "instant" });
    $("h3", node).focus({ preventScroll: true });
  };
  if (still || !PROJECTS.find((p) => p.id === id).facts) return land();
  const b = button.getBoundingClientRect(),
    door = el("div", { className: "door" }, el("i"), el("i")),
    w = Math.min(70, b.width * 0.4),
    h = b.height * 0.3;
  door.setAttribute("aria-hidden", "true");
  door.style.background = `color-mix(in srgb, ${SHOP[id]} 30%, #ffd98a)`;
  document.body.append(door);
  const from = {
      left: `${b.left + (b.width - w) / 2}px`,
      top: `${b.bottom - h - 30}px`,
      width: `${w}px`,
      height: `${h}px`,
    },
    to = { left: "0px", top: "0px", width: `${innerWidth}px`, height: `${innerHeight}px` };
  try {
    await door.animate([from, to], { duration: 520, easing: "cubic-bezier(.6,0,.3,1)", fill: "forwards" }).finished;
    land();
    await door.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, delay: 90, fill: "forwards" }).finished;
  } finally {
    door.remove();
  }
}

/* ---------- works ---------- */
function renderWorks() {
  $("#work-list").replaceChildren(
    ...WORKS.map((w) =>
      el(
        "article",
        { className: "work" },
        el(
          "a",
          {
            className: "work__shot",
            href: w.shotLink || w.links[0][1],
            target: "_blank",
            rel: "noopener noreferrer",
            tabIndex: -1,
            ariaHidden: "true",
          },
          el("img", { src: w.shot, alt: "", width: 1200, height: 750, loading: "lazy", decoding: "async" }),
        ),
        el("h3", { textContent: pick(w.name) }),
        el(
          "p",
          { className: "work__price" },
          el("strong", { textContent: pick(w.price) }),
          " ",
          el("span", { textContent: pick(w.note) }),
        ),
        el("p", { className: "work__text", textContent: pick(w.text) }),
        w.terms ? el("p", { className: "work__terms", textContent: pick(w.terms) }) : "",
        el(
          "div",
          { className: "proj__acts" },
          ...w.links.map(([label, href], k) => outLink(pick(label), pick(href), k ? "proj__link" : "btn btn--line")),
        ),
      ),
    ),
  );
}

/* ---------- tooltip ---------- */
const tip = $("#tip");
function showTip(text, x, y) {
  tip.textContent = text;
  tip.hidden = false;
  const w = tip.offsetWidth;
  tip.style.transform = `translate(${Math.round(clamp(x - w / 2, 8, innerWidth - w - 8))}px, ${Math.round(Math.max(8, y - tip.offsetHeight - 10))}px)`;
}
const hideTip = () => {
  tip.hidden = true;
};
addEventListener("scroll", hideTip, { passive: true });
const nCommits = (n) => (lang === "tr" ? `${n} commit` : `${n} commit${n === 1 ? "" : "s"}`);

/* ---------- github section ---------- */
function renderGithub() {
  const status = $("#gh-status");
  if (!data) {
    status.textContent = t(
      "Commit verisi yüklenemedi. Güncel geçmiş GitHub profilimde.",
      "Commit data could not be loaded. My GitHub profile has the current history.",
    );
    return;
  }
  const when = new Intl.DateTimeFormat(lang, {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(data.live ? data.checkedAt : data.generatedAt));
  status.textContent = data.live
    ? t(`GitHub'dan alındı: ${when}`, `Fetched from GitHub: ${when}`)
    : t(`Kayıtlı veri: ${when}`, `Saved data: ${when}`);
  status.classList.toggle("is-live", data.live);

  const repos = perRepo(data);
  $("#gh-filter").replaceChildren(
    ...[[null, data.commits.length], ...repos].map(([name, n]) => {
      const b = el("button", { type: "button" }, name || t("Tümü", "All"), el("span", { textContent: n }));
      b.setAttribute("aria-pressed", String(repoFilter === name));
      b.onclick = () => {
        repoFilter = name;
        renderGithub();
        $$("#gh-filter button")
          .find((x) => x.getAttribute("aria-pressed") === "true")
          .focus({ preventScroll: true });
      };
      return b;
    }),
  );

  const weeks = calendar(data, repoFilter),
    days = weeks.flatMap((w) => w.days),
    total = days.reduce((s, d) => s + d.count, 0);
  const active = days.filter((d) => d.count).length,
    best = days.reduce((a, b) => (b.count > a.count ? b : a));
  let run = 0,
    streak = 0;
  days.forEach((d) => {
    run = d.count ? run + 1 : 0;
    streak = Math.max(streak, run);
  });
  const stat = (v, l) => el("div", {}, el("strong", { textContent: v }), el("span", { textContent: l }));
  $("#gh-sum").replaceChildren(
    stat(total, t("katkı, son 53 hafta", "contributions, last 53 weeks")),
    stat(active, t("aktif gün", "active days")),
    stat(streak, t("gün, en uzun seri", "days, longest streak")),
    stat(
      best.count,
      best.count
        ? t(`en yoğun gün, ${dateText(best.date)}`, `busiest day, ${dateText(best.date)}`)
        : t("en yoğun gün", "busiest day"),
    ),
  );

  const level = (n) => (!n ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 12 ? 3 : 4);
  const cal = $("#cal"),
    frag = document.createDocumentFragment();
  let month = "";
  weeks.forEach((w, i) => {
    const m = w.days[0].date.slice(0, 7);
    if (m !== month && i < 51) {
      if (month || w.days[0].date.slice(8) < "15") {
        const s = el("span", { className: "cal__m", textContent: dateText(w.days[0].date, { month: "short" }) });
        s.style.gridColumn = `${i + 1} / span 4`;
        frag.append(s);
      }
      month = m;
    }
    w.days.forEach((d, r) => {
      const c = el("i");
      c.dataset.l = level(d.count);
      c.dataset.d = d.date;
      c.dataset.n = d.count;
      c.style.gridArea = `${r + 2} / ${i + 1}`;
      c.style.setProperty("--d", `${i * 9 + r * 14}ms`);
      frag.append(c);
    });
  });
  cal.replaceChildren(frag);

  const h = hours(data, repoFilter),
    max = Math.max(...h, 1),
    all = h.reduce((a, b) => a + b, 0),
    night = [22, 23, 0, 1, 2, 3].reduce((s, i) => s + h[i], 0);
  const share = Math.round((night / Math.max(all, 1)) * 100);
  $("#hours-note").textContent = t(
    `Gece payı %${share} (22:00 ile 04:00 arası).`,
    `${share}% of commits landed between 22:00 and 04:00.`,
  );
  const peak = h.indexOf(Math.max(...h));
  $("#hours").setAttribute("role", "img");
  $("#hours").setAttribute(
    "aria-label",
    t(
      `Saatlere göre commit. En yoğun saat ${String(peak).padStart(2, "0")}:00, ${nCommits(h[peak])}.`,
      `Commits by hour. The busiest is ${String(peak).padStart(2, "0")}:00 with ${nCommits(h[peak])}.`,
    ),
  );
  $("#hours").replaceChildren(
    ...h.map((n, i) => {
      const b = el("div", { title: `${String(i).padStart(2, "0")}:00, ${nCommits(n)}` });
      const bar = el("i");
      bar.style.height = `${(n / max) * 100}%`;
      b.append(bar);
      if (i % 6 === 0) b.append(el("span", { textContent: `${String(i).padStart(2, "0")}:00` }));
      return b;
    }),
  );

  $("#log").replaceChildren(
    ...data.commits
      .filter((c) => c.message && (!repoFilter || c.repo === repoFilter))
      .slice(0, 6)
      .map((c) =>
        el(
          "li",
          {},
          el("span", { className: "log__msg", textContent: c.message }),
          el("span", { className: "log__meta", textContent: `${c.repo}, ${dateText(dayKey(c.date))}` }),
        ),
      ),
  );

  if (!$("#log").children.length)
    $("#log").append(
      el("li", {
        textContent: t("Bu projenin commit mesajları gizli.", "Commit messages for this project are hidden."),
      }),
    );

  const months = {};
  days.forEach((d) => {
    const k = d.date.slice(0, 7);
    months[k] = (months[k] || 0) + d.count;
  });
  const table = el("table"),
    head = el(
      "tr",
      {},
      el("th", { textContent: t("Ay", "Month") }),
      el("th", { textContent: t("Katkı", "Contributions") }),
    );
  table.append(
    el("thead", {}, head),
    el(
      "tbody",
      {},
      ...Object.entries(months).map(([k, n]) =>
        el(
          "tr",
          {},
          el("td", { textContent: dateText(`${k}-01`, { month: "long", year: "numeric" }) }),
          el("td", { textContent: n }),
        ),
      ),
    ),
  );
  $("#table").replaceChildren(table);
}
$("#cal").addEventListener("pointerover", (e) => {
  const c = e.target.closest("i");
  if (!c) return hideTip();
  const b = c.getBoundingClientRect();
  showTip(
    `${dateText(c.dataset.d, { day: "numeric", month: "long", year: "numeric" })}: ${c.dataset.n} ${t("katkı", +c.dataset.n === 1 ? "contribution" : "contributions")}`,
    b.left + b.width / 2,
    b.top,
  );
});
$("#cal").addEventListener("pointerleave", hideTip);
const hourTip = (e) => {
  const b = e.target.closest("#hours > div");
  if (!b) return hideTip();
  const r = b.getBoundingClientRect();
  showTip(b.getAttribute("aria-label"), r.left + r.width / 2, r.top);
};
$("#hours").addEventListener("pointerover", hourTip);
$("#hours").addEventListener("focusin", hourTip);
$("#hours").addEventListener("pointerleave", hideTip);
$("#hours").addEventListener("focusout", hideTip);
new IntersectionObserver(
  ([e], o) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      o.disconnect();
    }
  },
  { threshold: 0.3 },
).observe($("#cal"));

/* ---------- skills and approach ---------- */
function renderLists() {
  $("#skill-list").replaceChildren(
    ...SKILLS.map(([name, tools, used, extra]) => {
      const where = el(
        "div",
        { className: "skill__where" },
        ...used.map((id) => {
          const b = el("button", { type: "button", textContent: PROJECTS.find((p) => p.id === id).name });
          b.onclick = () => openProject(id);
          return b;
        }),
      );
      if (extra) where.append(outLink(t(extra[0], extra[1]), extra[2]));
      return el(
        "div",
        { className: "skill" },
        el("h3", { textContent: pick(name) }),
        el("p", { textContent: tools.map(pick).join(", ") }),
        where,
      );
    }),
  );
  $("#way-steps").replaceChildren(
    ...WAY.map(([, title, text]) =>
      el("li", {}, el("h3", { textContent: pick(title) }), el("p", { textContent: pick(text) })),
    ),
  );
  setWord(0, true);
}
const ferryLine = createFerryLine($("#ferry-line"), WAY.length);
let word = -1;
function setWord(i, force) {
  if (i === word && !force) return;
  word = i;
  ferryLine.setStop(i);
  const s = el("span", { textContent: pick(WAY[i][0]) });
  $("#way-word").replaceChildren(s);
  $$("#way-steps li").forEach((n, k) => n.classList.toggle("on", k === i));
}

/* ---------- hero ---------- */
const city = createCity($("#city")),
  hero = $(".hero"),
  stage = $("#stage"),
  photo = $("#photo"),
  pctx = photo.getContext("2d");
const portrait = new Image(),
  small = document.createElement("canvas");
portrait.src = "/profile.jpg";
let photoKey = "";
function sizePhoto() {
  const b = photo.getBoundingClientRect(),
    d = Math.min(2, devicePixelRatio || 1);
  photo.width = Math.round(photo.clientWidth * d) || 1;
  photo.height = Math.round(photo.clientHeight * d) || 1;
  photoKey = "";
  return b;
}
const noise = (a, b) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
// Cells open outward from the centre with a ragged edge while the picture itself sharpens.
function drawPhoto(open, sharp) {
  if (!portrait.complete || !portrait.naturalWidth) return;
  const key = `${open.toFixed(3)}|${sharp.toFixed(2)}`;
  if (key === photoKey) return;
  photoKey = key;
  const W = photo.width,
    H = photo.height,
    iw = portrait.naturalWidth,
    ih = portrait.naturalHeight;
  pctx.clearRect(0, 0, W, H);
  if (open <= 0) return;
  const zoom = 1.6,
    sw = Math.min(iw, (ih * W) / H) / zoom,
    sh = (sw * H) / W,
    sx = clamp(iw * 0.55 - sw / 2, 0, iw - sw),
    sy = clamp(ih * 0.57 - sh / 2, 0, ih - sh);
  const across = [14, 22, 34, 52, 80, 130, 220][Math.min(6, Math.floor(sharp * 7))];
  let src = portrait,
    crop = [sx, sy, sw, sh];
  if (sharp < 1) {
    small.width = across;
    small.height = Math.round((across * H) / W);
    small.getContext("2d").drawImage(portrait, sx, sy, sw, sh, 0, 0, small.width, small.height);
    src = small;
    crop = [0, 0, small.width, small.height];
  }
  pctx.imageSmoothingEnabled = sharp >= 1;
  if (open < 1) {
    const cols = 16,
      cell = W / cols,
      rows = Math.ceil(H / cell);
    pctx.save();
    pctx.beginPath();
    const edge = [];
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const d = Math.hypot((x + 0.5) / cols - 0.5, (y + 0.5) / rows - 0.5) / 0.71,
          at = d * 0.7 + noise(x, y) * 0.3;
        if (at < open) {
          pctx.rect(Math.floor(x * cell), Math.floor(y * cell), Math.ceil(cell) + 1, Math.ceil(cell) + 1);
          if (at > open - 0.06) edge.push([x, y]);
        }
      }
    pctx.clip();
    pctx.drawImage(src, ...crop, 0, 0, W, H);
    pctx.restore();
    pctx.fillStyle = "#ffb547";
    edge.forEach(([x, y]) =>
      pctx.fillRect(Math.floor(x * cell), Math.floor(y * cell), Math.ceil(cell), Math.ceil(cell)),
    );
  } else pctx.drawImage(src, ...crop, 0, 0, W, H);
}

/* ---------- frame loop: every scroll effect reads one smoothed value ---------- */
let moved = true; // the page scrolled or changed size since the last frame
addEventListener(
  "scroll",
  () => {
    moved = true;
  },
  { passive: true },
);
addEventListener("resize", () => {
  moved = true;
});
let eased = 0,
  lastDraw = 0,
  lastFrame = 0,
  statementWords = [];
function splitStatement() {
  const n = $("#statement");
  statementWords = n.textContent
    .trim()
    .split(/\s+/)
    .map((w) => el("span", { textContent: w }));
  n.replaceChildren(...statementWords.flatMap((s, i) => (i ? [" ", s] : [s])));
}

function frame(now) {
  requestAnimationFrame(frame);
  if (document.hidden) return;
  if (still && !moved && now - lastFrame < 500) return; // nothing moves, so there is nothing to measure
  const vh = innerHeight,
    box = hero.getBoundingClientRect(),
    target = brief ? 0 : clamp(-box.top / Math.max(1, box.height - vh));
  eased += (target - eased) * (still ? 1 : 1 - 0.86 ** (Math.min(100, now - lastFrame) / 16.7));
  lastFrame = now;
  if (Math.abs(target - eased) < 0.0005) eased = target;
  if (box.bottom > 0) {
    const p = eased,
      out = ease(0.04, 0.26, p),
      text = ease(0.56, 0.72, p);
    stage.style.setProperty("--out", out.toFixed(3));
    stage.style.setProperty("--in", text.toFixed(3));
    stage.classList.toggle("is-about", p > 0.5);
    drawPhoto(ease(0.44, 0.72, p) * 1.02, ease(0.56, 0.86, p));
    if (now - lastDraw > (still ? 400 : 40)) {
      lastDraw = now;
      city.setProgress(p);
      city.draw(still ? 4000 : now);
    }
  }
  if (moved) pageState();
  moved = false;
  drawScenes(now, still);

  const sb = $("#statement").getBoundingClientRect(),
    sp = clamp((vh * 0.88 - sb.top) / (vh * 0.5 + sb.height));
  statementWords.forEach((s, i) => s.classList.toggle("on", still || i / statementWords.length < sp * 1.05));

  const steps = $$("#way-steps li"),
    mid = vh * 0.5;
  let current = 0;
  steps.forEach((s, i) => {
    if (s.getBoundingClientRect().top < mid) current = i;
  });
  if (steps.length) setWord(current);
}

const legend = $("#legend-text");
let realSky = "";
function renderLegend() {
  if (!data) return;
  const shown = city.visibleWeeks(),
    n = shown.reduce((s, w) => s + w.count, 0);
  const sky =
    {
      rain: t(" Şu an İstanbul'da yağmur var.", " It is raining in Istanbul right now."),
      snow: t(" Şu an İstanbul'da kar yağıyor.", " It is snowing in Istanbul right now."),
      fog: t(" Şu an İstanbul sisli.", " Istanbul is foggy right now."),
    }[realSky] || "";
  legend.textContent = t(
    `Her bina bir hafta, her ışıklı pencere bir commit. Son ${shown.length} haftada ${n}.${sky}`,
    `Each building is a week, each lit window is a commit. ${n} in the last ${shown.length} weeks.${sky}`,
  );
}
stage.addEventListener("pointermove", (e) => {
  if (eased > 0.08 || e.target.closest("a, button")) return;
  const hit = city.hit(e.clientX, e.clientY);
  if (hit && hit.start)
    showTip(
      t(
        `${dateText(hit.start)} haftası: ${nCommits(hit.count)}`,
        `Week of ${dateText(hit.start)}: ${nCommits(hit.count)}`,
      ),
      hit.left,
      hit.top,
    );
  else hideTip();
});
stage.addEventListener("pointerleave", hideTip);

stage.addEventListener("click", (e) => {
  if (eased < 0.08 && !e.target.closest("a, button") && city.onFerry(e.clientX, e.clientY)) horn();
});
stage.addEventListener("pointermove", (e) => {
  stage.style.cursor = eased < 0.08 && city.onFerry(e.clientX, e.clientY) ? "pointer" : "";
});
function horn() {
  city.blowHorn();
  playHorn();
}

/* ---------- the city goes on: street, rooftops, ferry line, dawn ---------- */
const SHOP = {
  hangieasy: "#7a4fd0",
  oltvia: "#5d5a78",
  gate: "#3557e0",
  hangihikaye: "#c2415c",
  komplike: "#1f9d6b",
  evkiraathanesi: "#17764a",
  rich: "#d08a2c",
};
const streetView = $("#street-view"),
  signs = $("#street-signs");
const street = createStreet(
  streetView,
  PROJECTS.map((p) => ({ id: p.id, open: !!p.facts, color: SHOP[p.id] || "#8a5a44" })),
);
signs.append(
  ...PROJECTS.map((p, i) => {
    const b = el("button", { type: "button" }, el("span", { textContent: p.name }));
    b.onclick = () => enterShop(b, p.id);
    b.onpointerenter = b.onfocus = () => street.setHover(i);
    b.onpointerleave = b.onblur = () => street.setHover(-1);
    return b;
  }),
);
streetView.addEventListener("layout", ({ detail: { px, W, H } }) =>
  [...signs.children].forEach((b, i) => {
    const { x, w } = street.place(W, i);
    b.style.left = `${x * px}px`;
    b.style.width = `${w * px}px`;
    b.style.setProperty("--top", `${street.signTop(H) * px}px`);
    b.style.setProperty("--sign", `${10 * px}px`);
  }),
);
addScene(streetView, street);
const roofs = createRoofs($("#roofs"));
roofs.setFullMoon(isFullMoon());
city.setFullMoon(isFullMoon());
addScene($("#roofs"), roofs);
addScene($("#ferry-line"), ferryLine);
const narrow = matchMedia("(max-width: 900px)");
ferryLine.setAuto(narrow.matches);
narrow.addEventListener("change", () => ferryLine.setAuto(narrow.matches));
const cabinView = $("#dawn"),
  cabin = createCabin(cabinView);
addScene(cabinView, {
  ...cabin,
  draw(now) {
    const b = cabinView.getBoundingClientRect();
    cabin.setProgress(clamp((innerHeight - b.top) / Math.max(1, b.height * 1.02)));
    cabin.draw(now);
  },
});
const workshop = createWorkshop($("#workshop"));
addScene($("#workshop"), workshop);
const cluster = createCluster($("#cluster"));
cluster.setWake(isTheHour(istanbulNow()));
addScene($("#cluster"), cluster);
const lab = createLab($("#lab"), { t, dateText, still: () => still, tip: showTip, hideTip });
addScene($("#lab canvas"), lab.scene);

/* ---------- lost things: seven lights, one cat, and the sound of each place ---------- */
const toast = (text) => {
  const n = $("#toast");
  n.textContent = text;
  n.classList.remove("on");
  void n.offsetWidth;
  n.classList.add("on");
};
/** A wrapper around a canvas, so that small buttons can sit on the picture. */
const over = (canvas) => {
  const box = el("div", { className: "spot" });
  canvas.replaceWith(box);
  box.append(canvas);
  return box;
};
const SPOTS = {
  shore: stage,
  street: $(".street__in"),
  workshop: over($("#workshop")),
  roofs: over($("#roofs")),
  pier: over($("#ferry-line")),
  cluster: over($("#cluster")),
  cabin: over(cabinView),
};
const HIDDEN = {
  shore: [71.5, 93],
  street: [33.2, 12],
  workshop: [93, 11],
  roofs: [41, 22],
  pier: [88, 14],
  cluster: [27, 12],
  cabin: [96.5, 9],
};
const lost = LIGHTS.map((id) => {
  const b = el("button", { type: "button", className: "lost" }, el("i"));
  b.style.left = `${HIDDEN[id][0]}%`;
  b.style.top = `${HIDDEN[id][1]}%`;
  b.onclick = () => {
    if (!findLight(id)) return;
    chime();
    toast(
      allLit()
        ? t(
            "Yedi ışık tamam! Kız Kulesi'nin feneri yandı. Şehre in ve kürek çek.",
            "All seven lights! The Maiden's Tower is burning. Walk the city and row there.",
          )
        : t(`Bir ışık buldun. ${night().lights.length} / 7`, `You found a light. ${night().lights.length} / 7`),
    );
    $("#found").focus({ preventScroll: true });
  };
  SPOTS[id].append(b);
  return [id, b];
});
const TRAIL = [
  ["street", streetView, street],
  ["workshop", $("#workshop"), workshop],
  ["roofs", $("#roofs"), roofs],
  ["cabin", cabinView, cabin],
];
const puss = el("button", { type: "button", className: "puss" });
function placeCat() {
  const at = Math.min(night().cat, TRAIL.length - 1),
    [id, canvas, part] = TRAIL[at];
  TRAIL.forEach(([, , p], i) => p.setCat(i === at));
  refreshScenes();
  if (puss.parentElement !== SPOTS[id]) SPOTS[id].append(puss);
  const c = canvas.width && part.catAt(canvas.width, canvas.height);
  if (!c) return;
  const px = canvas.clientWidth / canvas.width,
    size = Math.max(44, c[2] * px, c[3] * px);
  Object.assign(puss.style, {
    left: `${canvas.offsetLeft + (c[0] + c[2] / 2) * px}px`,
    top: `${canvas.offsetTop + (c[1] + c[3] / 2) * px}px`,
    width: `${size}px`,
    height: `${size}px`,
  });
}
puss.onclick = () => {
  chime("meow");
  if (night().cat >= TRAIL.length - 1) {
    toast(t("Kedi yanına oturdu, artık bir yere kaçmıyor.", "The cat sits down beside you. It is done running."));
    return;
  }
  moveCat(night().cat + 1);
  placeCat();
  toast(t("Kedi kaçtı. Peşinden git!", "The cat ran off. Follow it!"));
  SPOTS[TRAIL[night().cat][0]].scrollIntoView({ behavior: still ? "instant" : "smooth", block: "center" });
  puss.focus({ preventScroll: true });
};
TRAIL.forEach(([, canvas]) => canvas.addEventListener("layout", placeCat));
function lostText() {
  const n = night().lights.length;
  $("#found").textContent = t(`${n} / 7 ışık`, `${n} / 7 lights`);
  $("#found").hidden = !n;
  lost.forEach(([id, b]) => {
    b.hidden = hasLight(id);
    b.setAttribute("aria-label", t("Kayıp ışığı al", "Take the lost light"));
  });
  puss.setAttribute("aria-label", t("Turuncu kediyi takip et", "Follow the orange cat"));
  $("#sound").textContent = sounding ? t("Sesi kapat", "Sound off") : t("Sesi aç", "Sound on");
  city.setFestival(allLit());
}
let sounding = false;
$("#sound").onclick = () => {
  sounding = toggleSound();
  listen();
  lostText();
};
$("#found").onclick = () => {
  if (allLit()) {
    location.href = "/sehir/?yer=kule";
    return;
  }
  const next = LIGHTS.find((id) => !hasLight(id)),
    hint = {
      shore: ["Biri Kız Kulesi'nin yakınında, suda.", "One is on the water, near the Maiden's Tower."],
      street: ["Biri çarşının gökyüzünde.", "One is in the sky above the street."],
      workshop: ["Biri atölyenin rafında.", "One is by the workshop shelves."],
      roofs: ["Biri çatıların üstünde.", "One is above the rooftops."],
      pier: ["Biri vapur hattında.", "One is on the ferry line."],
      cluster: ["Biri 42'nin tabelasının yanında.", "One is next to the 42 sign."],
      cabin: ["Sonuncusu sabah vapurunda.", "The last is on the morning ferry."],
    }[next];
  toast(t(`Şehirde yedi kayıp ışık var. ${hint[0]}`, `Seven lights are lost in the city. ${hint[1]}`));
};
/** The place nearest to the middle of the screen is the one you hear. */
function listen() {
  if (!sounding) return;
  let best = "",
    far = Infinity;
  for (const id of LIGHTS) {
    const b = SPOTS[id].getBoundingClientRect(),
      d = Math.max(0, b.top - innerHeight / 2, innerHeight / 2 - b.bottom);
    if (d < far) {
      far = d;
      best = id;
    }
  }
  setPlace(best);
}
$("#descend").addEventListener("click", (e) => {
  if (still || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault();
  const to = e.currentTarget.href;
  stage
    .animate(
      [
        { transform: "scale(1)", filter: "brightness(1)" },
        { transform: "scale(3.4)", filter: "brightness(0)" },
      ],
      { duration: 900, easing: "cubic-bezier(.6,0,.8,.4)", fill: "forwards" },
    )
    .finished.then(() => {
      location.href = to;
    });
});
addEventListener("pageshow", (e) => {
  if (e.persisted) stage.getAnimations().forEach((a) => a.cancel());
});

// The page gets lighter as the night goes on.
const HOURS = [
  ["street", "#projeler"],
  ["late", "#islerim"],
  ["deep", "#yetenekler"],
  ["early", "#calisma-yaklasimi"],
  ["first", "#egitimlerim"],
  ["dawn", "#iletisim"],
].map(([name, s]) => [name, $(s)]);
/** Also runs on scroll and at start, so the header is never see-through over text while frames are paused. */
function pageState() {
  root.classList.toggle("past-hero", hero.getBoundingClientRect().bottom < 90);
  setHour();
  listen();
}
addEventListener("scroll", pageState, { passive: true });
function setHour() {
  let now = "";
  HOURS.forEach(([name, n]) => {
    if (n.getBoundingClientRect().top < innerHeight * 0.6) now = name;
  });
  if ((root.dataset.hour || "") !== now) root.dataset.hour = now;
}

/* ---------- theme, language, menu ---------- */
function setTheme(next, save) {
  root.dataset.theme = next;
  $('meta[name="theme-color"]').content = next === "dark" ? "#0b151c" : "#e8eff0";
  $("#theme").setAttribute(
    "aria-label",
    next === "dark" ? t("Gündüze geç", "Switch to day") : t("Geceye geç", "Switch to night"),
  );
  if (store.get("theme") || save) city.setTheme(next);
  else city.setClock(); // until someone picks, the sky follows the clock in Istanbul
  if (save) store.set("theme", next);
}
const toggleTheme = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
function setLang(next) {
  lang = next;
  root.lang = lang;
  store.set("lang", lang);
  const dict = lang === "tr" ? TR : EN;
  $$("[data-i18n]").forEach((n) => {
    if (dict[n.dataset.i18n]) n.textContent = dict[n.dataset.i18n];
  });
  $$("[data-i18n-label]").forEach((n) => {
    if (dict[n.dataset.i18nLabel]) n.setAttribute("aria-label", dict[n.dataset.i18nLabel]);
  });
  $("#gh-user").placeholder = t("GitHub kullanıcı adın", EN.labUser);
  $("#lang").textContent = lang === "tr" ? "EN" : "TR";
  $("#lang").setAttribute("aria-label", lang === "tr" ? "Switch to English" : "Türkçeye geç");
  document.title = dict.title;
  $('meta[name="description"]').content = dict.description;
  $("#cv").href = `/assets/cv-mustafa-onur-cakal-${lang}.pdf`;
  history.replaceState(history.state, "", (lang === "en" ? "/en/" : "/") + location.hash);
  $$("[data-split]").forEach(split);
  splitStatement();
  renderProjects();
  renderWorks();
  renderGithub();
  renderLists();
  renderLegend();
  lab.refreshText();
  lostText();
  setMotion(!still);
  setBrief(brief);
  setTheme(root.dataset.theme);
}
$("#theme").onclick = toggleTheme;

/** Stops every moving thing on the page. Starts from the system setting, and the choice is remembered. */
function setMotion(on, save) {
  still = !on;
  root.classList.toggle("still", still);
  const b = $("#motion");
  b.setAttribute("aria-label", still ? t("Hareketi başlat", "Start motion") : t("Hareketi durdur", "Stop motion"));
  b.title = b.getAttribute("aria-label");
  if (still) {
    city.finishLights();
    lab.stop();
    refreshScenes();
    $$("[data-split], [data-in], #cal").forEach((n) => n.classList.add("in"));
  }
  if (save) store.set("motion", on ? "on" : "off");
}
$("#motion").onclick = () => setMotion(still, true);

/** One card per project and nothing that takes time to read. */
function setBrief(on, save) {
  brief = on;
  root.classList.toggle("brief", on);
  $$("[data-brief]").forEach((b) => {
    b.textContent = on ? t("Tam görünüm", "Full view") : t("Kısa görünüm", "Short view");
  });
  if (!save) return;
  store.set("brief", on ? "1" : "");
  $("#projeler").scrollIntoView({ behavior: "instant" });
}
$$("[data-brief]").forEach((b) => {
  b.onclick = () => {
    setBrief(!brief, true);
    $(".projects__top [data-brief]").focus({ preventScroll: true });
  };
});
$$("[data-street]").forEach((b) => {
  b.onclick = () =>
    $("#street").scrollBy({ left: b.dataset.street * innerWidth * 0.6, behavior: still ? "auto" : "smooth" });
});
$("#lang").onclick = () => setLang(lang === "tr" ? "en" : "tr");
const menu = (open) => {
  root.classList.toggle("menu-open", open);
  $("#burger").setAttribute("aria-expanded", String(open));
};
$("#burger").onclick = () => menu(!root.classList.contains("menu-open"));
$("#menu").addEventListener("click", (e) => {
  if (e.target.closest("a")) menu(false);
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});

/* ---------- boot ---------- */
const terminal = createTerminal($("#term"), {
  lang: () => lang,
  data: () => data,
  setLang,
  toggleTheme,
  openProject,
  horn,
  celebrate: () => city.celebrate(),
  rain: () => {
    city.setWeather(city.weather === "rain" ? (realSky === "rain" ? "" : realSky) : "rain");
    return city.weather === "rain";
  },
  tonight: (what) => {
    if (what === "sis") city.setWeather(city.weather === "fog" ? realSky : "fog");
    else if (what === "dolunay") {
      city.setFullMoon(true);
      roofs.setFullMoon(true);
      roofs.resize();
    } else if (what === "42") cluster.setWake(true);
    else return false;
    refreshScenes();
    return true;
  },
});
$("#year").textContent = new Date().getFullYear();
setLang(lang);
city.snapTheme();
watch();
if (still) city.finishLights();
new ResizeObserver(() => {
  city.resize();
  city.draw(still ? 4000 : performance.now());
  sizePhoto();
  renderLegend();
}).observe(stage);
sizePhoto();
city.draw(0);
requestAnimationFrame(frame);
requestAnimationFrame(() => root.classList.add("ready"));
onNight(lostText);
placeCat();
pageState();
// Projects are drawn by script, so a link like /#p-rich has to be followed again once they exist.
const linked = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
if (linked) linked.scrollIntoView({ behavior: "instant" });

istanbulSky().then((sky) => {
  if (!sky) return;
  realSky = sky;
  city.setWeather(sky);
  renderLegend();
});
function refresh(relight) {
  const weeks = calendar({ ...data, graph: {} });
  city.setWeeks(weeks, relight);
  lab.setWeeks(weeks);
  if (still) city.finishLights();
  fillProjects();
  renderGithub();
  renderLegend();
}
try {
  data = await loadSnapshot();
  refresh(true);
  terminal.run("whoami");
  const live = await goLive(data);
  if (live !== data) {
    data = live;
    refresh(false);
  }
} catch (err) {
  console.warn("GitHub data unavailable", err);
  renderGithub();
}
