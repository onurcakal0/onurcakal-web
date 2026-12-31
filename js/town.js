// The walkable city at /sehir/. One street, four rooms, a roof and a secret; everything is drawn in code.
import { css, mix, clamp, hash, layer, gull, drawFerry, istanbulNow } from "./city.js?v=302d4ca11e";
import { createStreet, createRoofs, sky, starsOn, playHorn } from "./scenes.js?v=302d4ca11e";
import { createWorkshop, createCluster, createCabin, createLantern } from "./rooms.js?v=302d4ca11e";
import { moment, el, button } from "./moments.js?v=302d4ca11e";
import { penalty, story, poster } from "./arcade.js?v=302d4ca11e";
import {
  LIGHTS,
  night,
  onNight,
  hasLight,
  allLit,
  findLight,
  visit,
  forget,
  isFullMoon,
  isTheHour,
} from "./night.js?v=302d4ca11e";
import { toggleSound, setPlace, chime } from "./sound.js?v=302d4ca11e";
import { saveCard } from "./card.js?v=302d4ca11e";
import { istanbulSky } from "./weather.js?v=302d4ca11e";
import { PROJECTS } from "./projects.js?v=302d4ca11e";
import { loadSnapshot, calendar, hours, dayKey } from "./github.js?v=302d4ca11e";

const $ = (s) => document.querySelector(s),
  root = document.documentElement,
  query = new URLSearchParams(location.search);
const read = (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  keep = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* storage is optional */
    }
  };
let lang = (query.get("lang") || read("lang")) === "en" ? "en" : "tr",
  still = root.classList.contains("still");
const t = (tr, en) => (lang === "tr" ? tr : en),
  pick = (v) => (Array.isArray(v) ? t(...v) : v);
const box = (g, c, ...r) => {
    g.fillStyle = c;
    g.fillRect(...r);
  },
  spare = () => document.createElement("canvas");

/* ---------- places ---------- */
const SHOP = {
  hangieasy: "#7a4fd0",
  oltvia: "#5d5a78",
  gate: "#3557e0",
  hangihikaye: "#c2415c",
  komplike: "#1f9d6b",
  evkiraathanesi: "#17764a",
  rich: "#d08a2c",
};
const SHORE = 232,
  SHOPS = 60 * PROJECTS.length,
  END = SHORE + SHOPS,
  HOME = END + 20,
  SCHOOL = END + 116,
  WORK = END + 240,
  PIER = END + 324,
  LAST = PIER + 190;
const market = createStreet(
  spare(),
  PROJECTS.map((p) => ({ id: p.id, open: !!p.facts, color: SHOP[p.id] || "#8a5a44" })),
);
market.setCat(false);
const shopX = (id) => SHORE + PROJECTS.findIndex((p) => p.id === id) * 60 + 30;
const workshop = createWorkshop(spare()),
  cluster = createCluster(spare()),
  roofs = createRoofs(spare()),
  cabin = createCabin(spare()),
  lantern = createLantern(spare());
workshop.setMe(false);
workshop.setCat(false);
roofs.setCat(false);
cabin.setMe(false);
cabin.setCat(false);
roofs.setFullMoon(isFullMoon());
let notes = [],
  stories = null,
  weather = "",
  sitting = -1,
  morning = 0;

const room = (part, w, extra) => ({
  w,
  view: [280, 104],
  floor: (x, H) => H - 2,
  still: (H) => part.paint.still(w, H),
  live: (g, H, time, tick) => part.paint.live(g, w, H, time, tick),
  buffered: true,
  ...extra,
});
const SCENES = {
  street: {
    w: LAST,
    view: [350, 215],
    sound: (x) => (x < SHORE - 20 ? "shore" : x > PIER - 20 ? "pier" : "street"),
    floor: (x, H) => H - 12,
    still: paintTown,
    live: liveTown,
    start: 120,
    name: ["Çarşı", "The street"],
  },
  workshop: room(workshop, 300, { start: 26, name: ["Atölye", "The workshop"] }),
  cluster: room(cluster, 304, { start: 22, name: ["42 salonu", "The 42 cluster"] }),
  roofs: room(roofs, 430, {
    view: [300, 180],
    start: 20,
    name: ["Çatılar", "The rooftops"],
    floor: (x, H) => {
      const r = roofs.roofs().find((q) => x >= q.x && x < q.x + q.w);
      return r ? r.y - 4 : H - 10;
    },
  }),
  cabin: room(cabin, 300, { view: [280, 120], start: 26, name: ["Sabah vapuru", "The morning ferry"] }),
  tower: room(lantern, 260, { start: 40, name: ["Kız Kulesi", "The Maiden's Tower"] }),
};
const LIGHT_AT = {
  shore: ["street", 34, 34],
  street: ["street", SHORE + 210, 37],
  pier: ["street", LAST - 22, 36],
  workshop: ["workshop", 246, 36],
  cluster: ["cluster", 286, 36],
  roofs: ["roofs", 404, 33],
  cabin: ["cabin", 280, 36],
};

function paintTown(H) {
  const c = layer(LAST, H),
    g = c.getContext("2d"),
    G = H - 15,
    S = G - 26,
    stops = ["#0c1530", "#27305f", "#6a4a78"];
  g.drawImage(sky(LAST, H, stops), 0, 0);
  starsOn(g, LAST, H * 0.45, 9, 5);
  const moon = [170, Math.round(H * 0.2)],
    full = isFullMoon();
  for (let y = -9; y <= 9; y++)
    for (let x = -9; x <= 9; x++)
      if (x * x + y * y < 84 && (full || (x - 5) ** 2 + (y + 1) ** 2 > 60))
        box(g, "#f3e6c4", moon[0] + x, moon[1] + y, 1, 1);
  for (const [from, to] of [
    [0, SHORE + 4],
    [PIER - 6, LAST],
  ]) {
    // the strait at both ends of the street
    for (let x = from; x < to; x++) {
      const h = 8 + 4 * Math.sin(x * 0.045) + 3 * Math.sin(x * 0.11);
      box(g, "#1a1f46", x, S - h, 1, h + 1);
    }
    for (let x = from; x < to; x += 5) {
      const h = 5 + Math.floor(hash(x, 3) * 9);
      box(g, "#151a3c", x, S - h, 4, h);
      if (hash(x, 4) > 0.45) box(g, "#ffbf66", x + 1, S - h + 2, 1, 1);
    }
    for (let y = S; y < G + 2; y++)
      box(g, css(mix([58, 52, 104], [18, 26, 66], (y - S) / (G - S))), from, y, to - from, 1);
  }
  g.save();
  g.beginPath();
  g.rect(SHORE, 0, SHOPS, H);
  g.clip();
  g.drawImage(market.paint.still(SHOPS, H), SHORE, 0);
  g.restore();
  // pavement and rails run the whole way
  for (const [from, to] of [
    [0, SHORE],
    [END, LAST],
  ]) {
    box(g, "#4c4560", from, G, to - from, 1);
    box(g, "#2f2a42", from, G + 1, to - from, 4);
    box(g, "#1c1930", from, G + 5, to - from, H - G - 5);
    box(g, "#6f6a88", from, H - 6, to - from, 1);
    box(g, "#6f6a88", from, H - 2, to - from, 1);
    for (let x = from; x < to; x += 5)
      box(g, "#2a2640", x + ((hash(x, 2) * 3) | 0), G + 7 + ((hash(x, 4) * 5) | 0), 3, 1);
  }
  const lamp = (x) => {
    box(g, "#15111f", x, G - 30, 1, 31);
    box(g, "#15111f", x - 3, G - 30, 7, 1);
    box(g, "#ffe2a6", x - 3, G - 29, 2, 2);
    box(g, "#ffe2a6", x + 2, G - 29, 2, 2);
  };
  [22, 118, 214, PIER + 8, LAST - 34].forEach(lamp);
  for (let x = 4; x < SHORE; x += 9) {
    box(g, "#6f6a88", x, G - 5, 1, 5);
  }
  box(g, "#6f6a88", 0, G - 5, SHORE - 4, 1); // quay rail
  box(g, "#7a4c30", 128, G - 6, 22, 2);
  box(g, "#7a4c30", 128, G - 10, 22, 2);
  box(g, "#2a2030", 130, G - 4, 1, 4);
  box(g, "#2a2030", 147, G - 4, 1, 4); // bench
  const house = (x, w, h, wall) => {
    box(g, wall, x, G - h, w, h);
    box(g, css(mix([255, 235, 210], [60, 50, 80], 0.72)), x - 1, G - h, w + 2, 2);
    box(g, "#00000055", x + w - 1, G - h + 2, 1, h - 2);
  };
  const door = (x, tint) => {
    box(g, "#1a1526", x - 6, G - 19, 12, 19);
    box(g, tint, x - 5, G - 18, 10, 18);
    box(g, "#00000040", x, G - 18, 1, 18);
    box(g, "#1a1526", x + 2, G - 9, 1, 2);
  };
  // ladder to the roofs, guest house, school, workshop
  for (let y = G - 78; y < G; y += 4) box(g, "#a9a3c4", END + 4, y, 8, 1);
  box(g, "#a9a3c4", END + 4, G - 80, 1, 80);
  box(g, "#a9a3c4", END + 11, G - 80, 1, 80);
  house(HOME, 86, 92, "#4b3350");
  door(HOME + 43, "#c98f4e");
  guests().forEach(({ x, y }) => {
    box(g, "#6d4d70", x - 1, G - y - 1, 10, 11);
    box(g, "#1b1a38", x, G - y, 8, 9);
  });
  house(SCHOOL, 112, 74, "#1d2536");
  for (let k = 0; k < 6; k++)
    for (let r = 0; r < 3; r++)
      box(g, hash(k, r, 8) > 0.35 ? "#8fd3e0" : "#10182a", SCHOOL + 6 + k * 18, G - 66 + r * 14, 13, 8);
  box(g, "#0b101c", SCHOOL + 40, G - 24, 32, 24);
  door(SCHOOL + 56, "#7fe6d0");
  house(WORK, 76, 50, "#5a4136");
  box(g, "#ffd98a", WORK + 7, G - 26, 26, 17);
  box(g, "#5a4136", WORK + 19, G - 26, 1, 17);
  box(g, "#a8433a", WORK + 5, G - 31, 30, 4);
  door(WORK + 54, "#d6a25e");
  // pier hut
  box(g, "#d9cbb4", PIER + 26, G - 26, 44, 26);
  box(g, "#963f42", PIER + 22, G - 30, 52, 4);
  box(g, "#963f42", PIER + 26, G - 33, 44, 3);
  door(PIER + 48, "#35506b");
  box(g, "#35304f", PIER + 30, G - 20, 8, 8);
  box(g, "#35304f", PIER + 58, G - 20, 8, 8);
  box(g, "#5f4632", PIER + 74, G - 2, LAST - PIER - 74, 3);
  return c;
}
/** Windows of the guest house, filled from the ground up. */
function guests() {
  return Array.from({ length: 30 }, (_, i) => ({ x: HOME + 6 + (i % 6) * 13, y: 34 + Math.floor(i / 6) * 13 })).filter(
    ({ y }) => y < 90,
  );
}

let big = null;
function liveTown(g, H, time, tick) {
  const G = H - 15,
    S = G - 26;
  for (const [from, to] of [
    [0, SHORE],
    [PIER - 4, LAST],
  ]) {
    g.fillStyle = "#8f7fb8";
    for (let i = 0; i < (to - from) / 5; i++) {
      const x = from + Math.floor((hash(i, 5) * (to - from) + time / 400) % (to - from));
      if (x > PIER + 18 && x < PIER + 76) continue;
      g.globalAlpha = 0.5;
      g.fillRect(x, S + 2 + Math.floor(hash(i, 6) * 21), 3, 1);
    }
    g.globalAlpha = 1;
  }
  // the tower out at sea; its lamp burns once every light is home
  box(g, "#141a3c", 56, S + 6, 26, 3);
  box(g, "#a9a3bd", 61, S - 1, 16, 7);
  box(g, "#a9a3bd", 66, S - 11, 6, 11);
  box(g, "#7a3f45", 65, S - 13, 8, 2);
  box(g, "#7a3f45", 67, S - 15, 4, 2);
  box(g, "#a9a3bd", 68, S - 19, 1, 4);
  box(g, allLit() ? "#ffe27a" : "#3b3560", 68, S - 9, 2, 3);
  if (allLit()) {
    g.globalAlpha = 0.25;
    box(g, "#ffe27a", 62, S - 13, 14, 9);
    g.globalAlpha = 1;
  }
  drawFerry(g, Math.round(((time / 1000) * 4) % (SHORE + 40)) - 30, S + 5);
  g.fillStyle = "#c3cfde";
  for (let i = 0; i < 5; i++) {
    const a = time / (2400 + i * 400) + i * 2,
      x = i < 3 ? 60 + i * 45 : PIER + 90 + (i - 3) * 40;
    gull(g, Math.round(x + Math.cos(a) * 18), Math.round(S - 24 + Math.sin(a * 1.4) * 8), ((tick >> 1) + i) & 1);
  }
  g.save();
  g.beginPath();
  g.rect(SHORE, G - 24, SHOPS, 60);
  g.clip();
  g.translate(SHORE, 0);
  market.paint.live(g, SHOPS, H, time, tick);
  g.restore();
  // visitors' windows
  guests().forEach(({ x, y }, i) => {
    if (!notes[i]) return;
    box(g, hash(i, tick >> 5) > 0.95 ? "#e8a02c" : "#ffcf7a", x, G - y, 8, 9);
    box(g, "#4b3350", x + 4, G - y, 1, 9);
    if (i % 3 === 0) {
      box(g, "#3b2a35", x + 1, G - y + 4, 3, 5);
      box(g, "#3b2a35", x + 1, G - y + 2, 2, 2);
    }
  });
  box(g, "#7fe6d0", SCHOOL + 50, G - 33, 1, 5);
  box(g, "#7fe6d0", SCHOOL + 50, G - 30, 4, 1);
  box(g, "#7fe6d0", SCHOOL + 53, G - 33, 1, 7);
  [
    [0, 4, 1],
    [3, 1, 3],
    [0, 4, 0],
  ].forEach(([dx, w], k) => box(g, "#7fe6d0", SCHOOL + 56, G - 33 + k * 3, 4, 1));
  box(g, "#7fe6d0", SCHOOL + 59, G - 33, 1, 4);
  box(g, "#7fe6d0", SCHOOL + 56, G - 30, 1, 4);
  for (let j = 0; j < 14; j++)
    box(
      g,
      ["#d8433f", "#f6f1e6", "#3f6fb5", "#f6f1e6"][Math.floor((j + tick * 0.5) / 3) % 4],
      WORK + 66,
      G - 22 + j,
      4,
      1,
    );
  // the big ferry at the pier
  if (!big) {
    big = layer(18, 10);
    drawFerry(big.getContext("2d"), 0, 0, "#dfe6ec");
  }
  g.imageSmoothingEnabled = false;
  g.drawImage(big, PIER + 84, G - 40 + Math.round(Math.sin(time / 1300)), 90, 40);
  // people who have something to say
  const nod = (tick >> 3) & 1,
    folk = (x, coat, hair, face = 1) => {
      box(g, coat, x - 4, G - 9, 8, 8);
      box(g, "#1a1526", x - 3, G - 1, 2, 4);
      box(g, "#1a1526", x + 1, G - 1, 2, 4);
      box(g, "#e0b48f", x - 3, G - 15 + nod, 6, 6);
      box(g, hair, x - 3, G - 16 + nod, 6, 3);
      box(g, "#1a1526", x + face, G - 13 + nod, 1, 1);
    };
  folk(74, "#5b7f9e", "#8d8a92", -1);
  box(g, "#c98f4e", 60, G - 20, 1, 1);
  for (let k = 0; k < 12; k++) box(g, "#c98f4e", 70 - k, G - 9 - k, 1, 1);
  box(g, "#a9a3c4", 58, G - 20, 1, 17);
  box(g, "#5b8ac2", 84, G - 2, 6, 5);
  folk(shopX("evkiraathanesi") - 20, "#6b6472", "#2a2030");
  folk(PIER + 82, "#22314a", "#e8eef4");
}

/* ---------- talking ---------- */
const dialog = $("#talk"),
  body = $("#talk-body"),
  title = $("#talk-title");
let after = null;
function open(name, ...kids) {
  title.textContent = name;
  body.replaceChildren(...kids);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  keys.clear();
  body.querySelector("button, a, select, input")?.focus({ preventScroll: true });
}
const shut = () => dialog.close();
dialog.addEventListener("close", () => {
  const f = after;
  after = null;
  f?.();
  canvas.focus({ preventScroll: true });
});
$("#talk-close").onclick = shut;
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) shut();
});
function say(name, lines, done) {
  let i = 0;
  const text = el("p", { className: "talk__line" }),
    next = button(
      "",
      () => {
        if (++i < lines.length) show();
        else {
          after = done || null;
          shut();
        }
      },
      "btn btn--line",
    );
  text.setAttribute("role", "status");
  const show = () => {
    text.textContent = lines[i];
    next.textContent = i < lines.length - 1 ? t("Devam", "Next") : t("Tamam", "OK");
  };
  show();
  open(name, text, el("div", { className: "talk__acts" }, next));
}
const link = (label, href) =>
  el("a", {
    className: "btn btn--quiet",
    textContent: label,
    href,
    ...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}),
  });
const toast = (text) => {
  const n = $("#toast");
  n.textContent = text;
  n.classList.remove("on");
  void n.offsetWidth;
  n.classList.add("on");
};

const day = (k) =>
  new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${k}T00:00:00Z`));
let told = 0;
function fisherman() {
  const who = t("Balıkçı Rıza", "Rıza the angler");
  if (!stories)
    return say(who, [
      t("Bu gece deniz sessiz. Biraz sonra yine uğra.", "The sea is quiet tonight. Come by again in a while."),
    ]);
  const tale = stories[told++ % stories.length];
  say(
    who,
    tale.map((x) => t(...x)),
  );
}
function makeStories(data) {
  const days = calendar(data).flatMap((w) => w.days),
    best = days.reduce((a, b) => (b.count > a.count ? b : a)),
    h = hours(data),
    all = h.reduce((a, b) => a + b, 0),
    late = [22, 23, 0, 1, 2, 3].reduce((s, i) => s + h[i], 0),
    last = data.commits.find((c) => c.message);
  let run = 0,
    streak = 0;
  days.forEach((d) => {
    run = d.count ? run + 1 : 0;
    streak = Math.max(streak, run);
  });
  return [
    [
      [
        "Onur'u mu arıyorsun? Şu yanan pencerelerin hepsi onun.",
        "Looking for Onur? Every lit window out there is his.",
      ],
      [
        `${day(best.date)} günü bir oturdu, ${best.count} kere kaydetti. O gün balık bile tutmadım, onu izledim.`,
        `On ${day(best.date)} he sat down and saved his work ${best.count} times. I forgot about the fish and watched.`,
      ],
    ],
    [
      [
        `Bu çocuk gece kuşu. ${all} commit'in yüzde ${Math.round((late / all) * 100)}'i akşam ondan sonra.`,
        `That one is a night owl. ${Math.round((late / all) * 100)}% of ${all} commits came after ten at night.`,
      ],
      ["Denizde de öyledir, en iyi balık gece gelir.", "Same at sea. The best fish come at night."],
    ],
    [
      [`Bir keresinde ${streak} gün hiç ara vermedi.`, `Once he went ${streak} days without a break.`],
      ["Ben oltayı o kadar gün tutamam, kolum kopar.", "I couldn't hold a rod that long. My arm would fall off."],
    ],
    ...(last
      ? [
          [
            [
              `En son ${day(dayKey(last.date))} günü şunu yazmış: "${last.message}"`,
              `His latest note, from ${day(dayKey(last.date))}, says: "${last.message}"`,
            ],
            ["Ne demek bilmem ama uykusuz bir cümle.", "No idea what it means, but it sounds short on sleep."],
          ],
        ]
      : []),
  ];
}
const KEMAL = [
  [
    "Doktor çayı azalt dedi, ben de doktoru azalttım.",
    "The doctor told me to cut down on tea, so I cut down on the doctor.",
  ],
  [
    "Bizim hanım aradı, beş dakikaya geliyorum dedim. O dün akşamdı.",
    "My wife called. Five minutes, I said. That was last night.",
  ],
  [
    "Bu sandalyenin ayağı hâlâ sallanıyor, üç senedir söylüyorum.",
    "This chair still wobbles. I've been saying so for three years.",
  ],
  [
    "Televizyonda maç var, kimse izlemiyor, herkes hakem.",
    "There's a match on. Nobody is watching, everybody is the referee.",
  ],
];
let kemal = 0;

const projectOf = (id) => PROJECTS.find((p) => p.id === id);
function shop(id) {
  const p = projectOf(id),
    more = el(
      "div",
      { className: "talk__acts" },
      ...(p.links ? [link(pick(p.links[0][0]), p.links[0][1])] : []),
      link(t("Projenin sayfası", "About the project"), `${lang === "en" ? "/en/" : "/"}#p-${id}`),
    );
  if (!p.facts)
    return say(p.name, [
      t("Kepenk kapalı. İçeriden klavye sesi geliyor.", "The shutter is down. You can hear typing inside."),
      t('Kapıda bir not var: "Ayrıntılar şimdilik bizde."', 'A note on the door: "The details stay with us for now."'),
    ]);
  const game = {
    hangieasy: () => moment(id, lang),
    evkiraathanesi: () => moment(id, lang),
    rich: () => moment(id, lang),
    komplike: () => penalty(t),
    hangihikaye: () => story(t),
    gate: () => poster(t),
  }[id];
  open(p.name, el("p", { className: "talk__lead", textContent: pick(p.lead) }), game ? game() : "", more);
}
const ISSUE = "https://github.com/onurcakal0/onurcakal-web/issues/new?template=pencere.yml";
function guestHouse() {
  const list = notes.length
    ? el(
        "ul",
        { className: "notes" },
        ...notes.map((n) =>
          el("li", {}, el("p", { textContent: n.text }), el("span", { textContent: `${n.name}, ${day(n.date)}` })),
        ),
      )
    : el("p", {
        textContent: t(
          "Bütün pencereler karanlık. İlk ışığı sen yakabilirsin.",
          "Every window is dark. You could light the first one.",
        ),
      });
  open(
    t("Misafir Apartmanı", "The guest house"),
    el("p", {
      className: "talk__lead",
      textContent: t("Burada her ışıklı pencere bir ziyaretçinin notu.", "Every lit window here is a visitor's note."),
    }),
    list,
    el("div", { className: "talk__acts" }, link(t("Pencere yak", "Light a window"), ISSUE)),
    el("p", {
      className: "try__note",
      textContent: t(
        "Not GitHub'da yazılır, hesap gerekir. Kullanıcı adın görünür. Onur onaylayınca pencere yanar.",
        "Notes are written on GitHub, so you need an account, and your username is shown. The window lights up once Onur approves it.",
      ),
    }),
  );
}

/* ---------- things to walk up to ---------- */
const go = (scene, x) => () => enter(scene, x);
const THINGS = {
  street: [
    { x: 74, name: ["Balıkçıyla konuş", "Talk to the angler"], act: fisherman },
    {
      x: 139,
      name: ["Banka otur", "Sit on the bench"],
      act: () =>
        say(t("Bank", "The bench"), [
          t(
            "Oturdun. Karşı kıyıda ışıklar bir bir sönüyor, biri hâlâ açık.",
            "You sit. Across the water the lights go out one by one. One is still on.",
          ),
        ]),
    },
    ...PROJECTS.map((p) => ({
      x: shopX(p.id) + 8,
      name: [`${p.name}: ${p.facts ? "içeri gir" : "kapıyı çal"}`, `${p.name}: ${p.facts ? "go in" : "knock"}`],
      act: () => shop(p.id),
    })),
    {
      x: shopX("evkiraathanesi") - 20,
      w: 7,
      name: ["Kemal'le konuş", "Talk to Kemal"],
      act: () => say("Kemal", [t(...KEMAL[kemal++ % KEMAL.length])]),
    },
    { x: END + 8, w: 8, name: ["Merdivenden çatıya çık", "Climb to the roofs"], act: go("roofs") },
    { x: HOME + 43, name: ["Misafir Apartmanı'na bak", "Look at the guest house"], act: guestHouse },
    { x: SCHOOL + 56, name: ["42 salonuna gir", "Enter the 42 cluster"], act: go("cluster") },
    { x: WORK + 54, name: ["Atölyeye gir", "Enter the workshop"], act: go("workshop") },
    {
      x: PIER + 82,
      w: 9,
      name: ["Kaptanla konuş", "Talk to the captain"],
      act: () => {
        playHornIfOn();
        say(
          t("Kaptan", "The captain"),
          allLit()
            ? [
                t(
                  "Işıkların hepsini toplamışsın. Kız Kulesi'nin feneri yandı, sandal hazır.",
                  "You found every light. The Maiden's Tower is burning again and the rowing boat is ready.",
                ),
              ]
            : [
                t(
                  "İlk vapur gün doğarken kalkar. Biniyorsan bin, ama şehirde kayıp ışıklar kaldı.",
                  "The first ferry leaves at sunrise. Board if you like, but there are lost lights in the city.",
                ),
                t(
                  `Yedi taneydiler, sende ${night().lights.length} var. Yüksekte dururlar, zıplaman gerekir.`,
                  `There were seven and you have ${night().lights.length}. They float high, so you'll have to jump.`,
                ),
              ],
        );
      },
    },
    { x: PIER + 128, w: 16, name: ["Vapura bin", "Board the ferry"], act: go("cabin") },
    {
      x: LAST - 12,
      w: 9,
      when: allLit,
      name: ["Kız Kulesi'ne kürek çek", "Row to the Maiden's Tower"],
      act: go("tower"),
    },
  ],
  workshop: [
    {
      x: 138,
      w: 24,
      name: ["Tezgâha bak", "Look at the bench"],
      act: () =>
        open(
          t("Atölye", "The workshop"),
          el("p", {
            className: "talk__lead",
            textContent: t(
              "Ekranda bir berber sitesi kuruluyor. Hazır şablonlar rafta, sana özeli tezgâhta yapılır.",
              "A barber's website is coming together on the screen. Templates are on the shelf, custom work happens on the bench.",
            ),
          }),
          el(
            "div",
            { className: "talk__acts" },
            link(t("Hazır şablon", "Ready-made template"), "https://onurcakal.gumroad.com/l/barbershop-template"),
            link(
              t("Sana özel site", "A site built for you"),
              "https://bionluk.com/onurcakal0/markan-icin-modern-ve-profesyonel-web-sitesi-kodlayabilirim-899703",
            ),
          ),
        ),
    },
    {
      x: 70,
      w: 14,
      name: ["Aletlere bak", "Look at the tools"],
      act: () =>
        say(t("Alet panosu", "The tool board"), [
          t(
            "Çekiç, testere, anahtar, fırça. Altlarında küçük etiketler var: Flask, React, Swift, sabır.",
            "Hammer, saw, wrench, brush. Each has a small label: Flask, React, Swift, patience.",
          ),
        ]),
    },
    { x: 8, w: 9, name: ["Sokağa çık", "Back to the street"], act: () => enter("street", WORK + 54) },
  ],
  cluster: [
    {
      x: 190,
      w: 14,
      name: ["Uyuyanı dürt", "Nudge the sleeper"],
      act: () =>
        say(t("Uykulu öğrenci", "Sleepy student"), [
          t("Hı? Segfault mu? Yok... rüyaymış.", "Huh? Segfault? No... it was a dream."),
          t(
            "Burada hoca yok, ders yok. Kırılana kadar denersin, sonra yanındakine sorarsın.",
            "No teachers here, no lectures. You try until it breaks, then you ask the person next to you.",
          ),
          t("Saat 00.42'de gel, o zaman herkes uyanık olur.", "Come back at 00:42. Everyone is awake then."),
        ]),
    },
    {
      x: 60,
      w: 14,
      name: ["Boş ekrana bak", "Look at a free screen"],
      act: () =>
        say(t("Ekran", "The screen"), [
          "$ whoami",
          t(
            "Mustafa Onur Çakal. Doğuş Üniversitesi Yazılım Mühendisliği, 42 İstanbul Havuzu 2026.",
            "Mustafa Onur Çakal. Software Engineering at Doğuş University, 42 Istanbul Piscine 2026.",
          ),
          t("$ sleep 8: komut bulunamadı", "$ sleep 8: command not found"),
        ]),
    },
    { x: 8, w: 9, name: ["Sokağa çık", "Back to the street"], act: () => enter("street", SCHOOL + 56) },
  ],
  roofs: [
    {
      x: 292,
      w: 15,
      name: ["Kuleye bak", "Look at the tower"],
      act: () =>
        say("Galata", [
          t(
            "Buradan bütün şehir görünüyor. Aşağıda tramvay döndü, birinin çamaşırı unutulmuş.",
            "You can see the whole city. The tram has turned around below, and someone forgot their washing.",
          ),
          isFullMoon()
            ? t("Dolunay var. Bütün kediler çatıya çıkmış.", "The moon is full. Every cat has come up here.")
            : t("Dolunayda buraya bütün kediler çıkarmış.", "They say every cat comes up here when the moon is full."),
        ]),
    },
    { x: 9, w: 9, name: ["Aşağı in", "Climb down"], act: () => enter("street", END + 8) },
  ],
  cabin: [
    { x: 120, w: 16, name: ["Otur, sabahı bekle", "Sit and wait for morning"], act: sit },
    { x: 8, w: 9, name: ["İskeleye in", "Back to the pier"], act: () => enter("street", PIER + 128) },
  ],
  tower: [
    {
      x: 203,
      w: 12,
      name: ["Mektubu oku", "Read the letter"],
      act: () =>
        open(
          t("Mektup", "The letter"),
          ...[
            t(
              "Buraya kadar geldiysen sen de ayrıntıların peşinden gidenlerdensin.",
              "If you came this far, you are someone who follows the details too.",
            ),
            t(
              "Bu şehri geceleri kurdum, her penceresi bir commit. Çoğunu kimse fark etmeyecek diye düşünmüştüm. Sen ettin.",
              "I built this city at night, one commit per window. I thought most of it would go unnoticed. You noticed.",
            ),
            t(
              "Aklında bir fikir varsa yaz. Belki sıradaki dükkân ikimizin olur.",
              "If you have an idea in mind, write to me. The next shop on the street might be ours.",
            ),
            "Onur",
          ].map((x) => el("p", { className: "letter", textContent: x })),
          el(
            "div",
            { className: "talk__acts" },
            link("musonur2007@gmail.com", "mailto:musonur2007@gmail.com"),
            cardButton(),
          ),
        ),
    },
    {
      x: 130,
      w: 16,
      name: ["Fenere bak", "Look at the lantern"],
      act: () =>
        say(t("Fener", "The lantern"), [
          t(
            "Topladığın yedi ışık camın etrafında dönüyor. Şehrin bütün pencereleri yanık.",
            "The seven lights you found circle the glass. Every window in the city is lit.",
          ),
        ]),
    },
    { x: 14, w: 10, name: ["Geri kürek çek", "Row back"], act: () => enter("street", LAST - 12) },
  ],
};
let sound = false;
const playHornIfOn = () => {
  if (sound) playHorn();
};
const cardButton = () =>
  button(t("Gece kartımı indir", "Download my night card"), () => saveCard(t, lang), "btn btn--quiet");

/* ---------- the cat ---------- */
const TRAIL = [
  ["street", 176],
  ["street", SHORE + 130],
  ["street", SCHOOL - 6],
  ["roofs", 210],
  ["roofs", 386],
];
let cat = { step: 0, scene: "street", x: 176, to: 176, dir: 1 };
function followCat() {
  chime("meow");
  if (cat.step === TRAIL.length - 1)
    return toast(
      t("Kedi mırlıyor. Yukarıda, hemen yanında bir ışık var.", "The cat purrs. There is a light just above it."),
    );
  const [scene, x] = TRAIL[++cat.step];
  toast(
    scene === cat.scene
      ? t("Kedi koştu. Peşinden git.", "The cat ran off. Follow it.")
      : t("Kedi merdivenden çatıya tırmandı.", "The cat went up the ladder to the roofs."),
  );
  if (scene === cat.scene) cat.to = x;
  else cat = { step: cat.step, scene, x, to: x, dir: 1 };
}

/* ---------- moving ---------- */
const canvas = $("#town"),
  ctx = canvas.getContext("2d"),
  keys = new Set();
let here = "street",
  W = 0,
  H = 0,
  px = 4,
  back = null,
  buffer = null,
  camera = 0,
  last = 0,
  goal = null,
  near = null,
  bound = null;
const me = { x: 120, y: 0, lift: 0, vy: 0, dir: 1, step: 0 };
const scene = () => SCENES[here];

function resize() {
  const vw = innerWidth,
    vh = innerHeight,
    tall = vw < vh,
    [w, h] = scene().view;
  px = Math.max(2, Math.floor(Math.min(vw / (tall ? w * 0.46 : w), (tall ? vh * 0.62 : vh) / (h * 0.9))));
  W = Math.ceil(vw / px);
  H = Math.min(Math.ceil((tall ? vh * 0.62 : vh) / px), Math.round(h * 1.25));
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = `${W * px}px`;
  canvas.style.height = `${H * px}px`;
  back = scene().still(H);
  buffer = scene().buffered ? layer(scene().w, H) : null;
  me.y = scene().floor(me.x, H);
  last = 0;
}
function enter(next, x = SCENES[next].start) {
  const cut = $("#cut");
  keys.clear();
  goal = null;
  near = null;
  sitting = -1;
  morning = 0;
  cabin.setProgress(0.12);
  cabin.setMe(false);
  const swap = () => {
    here = next;
    me.x = x;
    me.lift = me.vy = 0;
    resize();
    visit(next);
    setPlace(pickSound());
    $("#place").textContent = pick(scene().name);
    cut.classList.remove("on");
    canvas.setAttribute("aria-label", pick(scene().name));
    if (next === "cluster") cluster.setWake(query.get("gece") === "42" || isTheHour(istanbulNow()));
  };
  if (still) return swap();
  cut.classList.add("on");
  setTimeout(swap, 260);
}
const pickSound = () => (scene().sound ? scene().sound(me.x) : here);
function sit() {
  sitting = performance.now();
  cabin.setMe(true);
  goal = null;
  keys.clear();
  toast(t("Gün ağarıyor...", "Dawn is breaking..."));
  if (still) {
    morning = 1;
    ending();
  }
}
function ending() {
  sitting = -2;
  open(
    t("Günaydın", "Good morning"),
    el("p", {
      className: "talk__lead",
      textContent: t(
        `Gece bitti. ${night().lights.length} ışık buldun, ${night().places.length} yer gezdin.`,
        `The night is over. You found ${night().lights.length} lights and saw ${night().places.length} places.`,
      ),
    }),
    el("p", {
      textContent: t(
        "Çay hâlâ sıcak. Bir fikrin varsa konuşalım.",
        "The tea is still warm. If you have an idea, let's talk.",
      ),
    }),
    el(
      "div",
      { className: "talk__acts" },
      link("musonur2007@gmail.com", "mailto:musonur2007@gmail.com"),
      link("LinkedIn", "https://linkedin.com/in/onurcakal"),
      link(t("Özgeçmiş (PDF)", "CV (PDF)"), `/assets/cv-mustafa-onur-cakal-${lang}.pdf`),
      cardButton(),
      button(t("Geceye dön", "Back to the night"), () => {
        after = () => enter("street", PIER + 128);
        shut();
      }),
      button(t("Baştan başla", "Start over"), () => {
        forget();
        cat = { step: 0, scene: "street", x: 176, to: 176, dir: 1 };
        after = () => enter("street", 120);
        shut();
      }),
    ),
  );
  after = () => enter("cabin", 112); // closing the window gets you back on your feet
}

function things() {
  return THINGS[here].filter((o) => !o.when || o.when());
}
function look() {
  const all = things().map((o) => ({ ...o, d: Math.abs(o.x - me.x), r: o.w || 14 }));
  if (cat.scene === here && cat.x === cat.to)
    all.push({
      x: cat.x,
      d: Math.abs(cat.x - me.x) - 3,
      r: 9,
      name: ["Kediyi takip et", "Follow the cat"],
      act: followCat,
      cat: true,
    });
  const found = sitting !== -1 ? null : all.filter((o) => o.d < o.r).sort((a, b) => a.d - b.d)[0] || null,
    b = $("#act");
  if ((found && pick(found.name)) !== (near && pick(near.name))) {
    b.hidden = !found;
    if (found) b.textContent = pick(found.name);
  }
  near = found;
}
const act = () => {
  if (near && !dialog.open) near.act();
};
const jump = () => {
  if (!me.lift && sitting === -1) me.vy = 2.55;
};

function move(dt) {
  const f = dt / 16.7;
  if (sitting >= 0) {
    morning = clamp((performance.now() - sitting) / 11000);
    if (morning >= 1) ending();
  }
  let dir = (keys.has("right") ? 1 : 0) - (keys.has("left") ? 1 : 0);
  if (dir) {
    goal = null;
    bound = null;
  } else if (goal !== null) {
    if (Math.abs(goal - me.x) < 1.2) {
      goal = null;
      look();
      if (bound && near?.act === bound) act();
      bound = null;
    } else dir = Math.sign(goal - me.x);
  }
  if (sitting !== -1 || dialog.open) dir = 0;
  if (dir) {
    me.dir = dir;
    me.x = clamp(me.x + dir * 1.1 * f, 5, scene().w - 5);
    me.step += f * 0.16;
  } else me.step = 0;
  if (me.vy || me.lift) {
    me.lift = Math.max(0, me.lift + me.vy * f);
    me.vy -= 0.13 * f;
    if (!me.lift) me.vy = 0;
  }
  const floor = scene().floor(me.x, H);
  me.y += (floor - me.y) * Math.min(1, 0.35 * f);
  if (cat.x !== cat.to) {
    cat.dir = Math.sign(cat.to - cat.x);
    cat.x += cat.dir * Math.min(Math.abs(cat.to - cat.x), 2.4 * f);
  }
  for (const id of LIGHTS) {
    const [s, x, up] = LIGHT_AT[id];
    if (s !== here || hasLight(id)) continue;
    const y = scene().floor(x, H) - up;
    if (Math.abs(me.x - x) < 9 && me.y - me.lift - 17 < y + 3 && me.y - me.lift > y) {
      findLight(id);
      chime();
      toast(
        allLit()
          ? t(
              "Yedi ışık tamam. Kız Kulesi'nin feneri yandı, iskelenin ucuna bak.",
              "All seven lights. The Maiden's Tower is burning, look at the end of the pier.",
            )
          : t(`Bir ışık buldun. ${night().lights.length} / 7`, `You found a light. ${night().lights.length} / 7`),
      );
    }
  }
  if (scene().sound) setPlace(pickSound());
  look();
}

/* ---------- drawing ---------- */
function drawMe(g, x, y) {
  const walk = Math.floor(me.step * 1.6) & 1,
    air = me.lift > 0,
    d = me.dir;
  g.globalAlpha = 0.3;
  box(g, "#000", x - 5, y - 1 + Math.round(me.lift), 10, 1);
  g.globalAlpha = 1;
  box(g, "#22314a", x - 3, y - 5, 2, air ? 3 : walk ? 4 : 5);
  box(g, "#22314a", x + 1, y - 5, 2, air ? 4 : walk ? 5 : me.step ? 4 : 5);
  box(g, "#a81f63", x - 4, y - 12, 8, 7);
  box(g, "#c43a7e", x - 3, y - 12, 6, 1);
  box(g, "#8a1850", d > 0 ? x - 4 : x + 2, y - 11, 2, 5 + (walk ? 0 : 1));
  box(g, "#e0b48f", x - 3, y - 18, 6, 6);
  box(g, "#231a22", x - 3, y - 19, 6, 3);
  box(g, "#231a22", d > 0 ? x - 4 : x + 2, y - 19, 2, 5);
  box(g, "#1a1526", x + (d > 0 ? 1 : -2), y - 15, 1, 1);
  box(g, "#5b8ac2", x - 4, y - 20, 8, 1);
  box(g, "#5b8ac2", x - (d > 0 ? 2 : -1), y - 17, 1, 3);
}
function drawCat(g, x, y, tick) {
  const run = cat.x !== cat.to,
    d = cat.dir;
  if (run) {
    box(g, "#e9a35a", x - 5, y - 6, 10, 4);
    box(g, "#e9a35a", x + d * 5 - 2, y - 9, 4, 4);
    box(g, "#e9a35a", x + d * 5 - 2, y - 10, 1, 1);
    box(g, "#e9a35a", x + d * 5 + 1, y - 10, 1, 1);
    box(g, "#e9a35a", x - d * 7 - 1, y - 8, 2, 2);
    const s = tick & 1;
    box(g, "#c47f3c", x - 4 + s, y - 2, 1, 2);
    box(g, "#c47f3c", x + 3 - s, y - 2, 1, 2);
    return;
  }
  box(g, "#e9a35a", x - 3, y - 7, 6, 7);
  box(g, "#e9a35a", x - 3, y - 12, 6, 5);
  box(g, "#e9a35a", x - 3, y - 13, 1, 1);
  box(g, "#e9a35a", x + 2, y - 13, 1, 1);
  box(g, "#1a1526", x - 2, y - 10, 1, 1);
  box(g, "#1a1526", x + 1, y - 10, 1, 1);
  box(g, "#fff4dc", x - 1, y - 6, 2, 4);
  box(g, "#e9a35a", x + 3, y - 3 - ((tick >> 2) & 1), 3, 1);
}
function drawSky(g, time) {
  if (here !== "street" || !weather) return;
  const s = time / 1000;
  if (weather === "fog") {
    g.fillStyle = "#aab4cc";
    for (let i = 0; i < 14; i++) {
      const w = 70 + hash(i, 1) * 90,
        x = ((hash(i, 2) * (W + w) + s * 3) % (W + w)) - w,
        y = H * (0.4 + hash(i, 3) * 0.5);
      g.globalAlpha = 0.12;
      for (let k = 0; k < 6; k++) g.fillRect(Math.round(x + k * 4), Math.round(y + k * 2), Math.round(w - k * 8), 2);
    }
  } else {
    const rain = weather === "rain";
    g.fillStyle = rain ? "#bcd3ee" : "#fff";
    g.globalAlpha = rain ? 0.4 : 0.85;
    for (let i = 0; i < W * 0.5; i++) {
      const y = (hash(i, 4) * H + s * (rain ? 150 : 14)) % H;
      g.fillRect(
        Math.floor((((hash(i, 5) * W + (rain ? -y * 0.2 : Math.sin(s + i) * 4)) % W) + W) % W),
        Math.floor(y),
        1,
        rain ? 4 : 1,
      );
    }
  }
  g.globalAlpha = 1;
}
function frame(now) {
  requestAnimationFrame(frame);
  if (document.hidden) return;
  let left = last ? Math.min(400, now - last) : 16.7;
  last = now;
  while (left > 0) {
    move(Math.min(17, left));
    left -= 17;
  } // small steps, so a slow device walks as fast as a quick one
  draw(now);
}
function draw(now) {
  const s = scene(),
    time = still ? 4000 : now,
    tick = Math.floor(time / 160),
    wide = s.w > W;
  camera = wide ? clamp(Math.round(me.x - W / 2), 0, s.w - W) : -Math.round((W - s.w) / 2);
  if (here === "cabin") cabin.setProgress(0.12 + 0.88 * morning);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  box(ctx, "#080b18", 0, 0, W, H);
  if (buffer) {
    const g = buffer.getContext("2d");
    g.drawImage(back, 0, 0);
    s.live(g, H, time, tick);
    ctx.drawImage(buffer, -camera, 0);
    ctx.translate(-camera, 0);
  } else {
    ctx.drawImage(back, -camera, 0);
    ctx.translate(-camera, 0);
    s.live(ctx, H, time, tick);
  }
  if (here !== "cabin" && here !== "tower") {
    const x = 8,
      y = s.floor(8, H);
    if (here !== "street" && here !== "roofs") {
      box(ctx, "#1a1526", 1, y - 30, 13, 30);
      box(ctx, "#c98f4e", 2, y - 29, 11, 29);
      box(ctx, "#1a1526", 10, y - 14, 1, 2);
    } else if (here === "roofs")
      for (let k = -4; k < 22; k += 4) {
        box(ctx, "#a9a3c4", x - 4, y - 14 + k, 8, 1);
        box(ctx, "#a9a3c4", x - 4, y - 18 + k, 1, 5);
        box(ctx, "#a9a3c4", x + 4, y - 18 + k, 1, 5);
      }
  }
  for (const id of LIGHTS) {
    const [where, x, up] = LIGHT_AT[id];
    if (where !== here || hasLight(id)) continue;
    const y = Math.round(s.floor(x, H) - up + Math.sin(time / 500 + x) * 1.5);
    ctx.globalAlpha = 0.18;
    box(ctx, "#ffd27a", x - 4, y - 4, 9, 9);
    ctx.globalAlpha = 0.4;
    box(ctx, "#ffd27a", x - 2, y - 2, 5, 5);
    ctx.globalAlpha = 1;
    box(ctx, "#fff6d0", x - 1, y - 1, 3, 3);
  }
  if (cat.scene === here) drawCat(ctx, Math.round(cat.x), Math.round(s.floor(cat.x, H)), tick);
  if (sitting === -1) drawMe(ctx, Math.round(me.x), Math.round(me.y - me.lift));
  if (near && !dialog.open && sitting === -1) {
    const y = Math.round(me.y - me.lift - 27 - ((tick >> 2) & 1));
    box(ctx, "#ffb547", Math.round(me.x) - 2, y, 5, 1);
    box(ctx, "#ffb547", Math.round(me.x) - 1, y + 1, 3, 1);
    box(ctx, "#ffb547", Math.round(me.x), y + 2, 1, 1);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  drawSky(ctx, time);
}

/* ---------- controls ---------- */
const MOVE = { ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right" };
addEventListener("keydown", (e) => {
  if (dialog.open || e.metaKey || e.ctrlKey || e.altKey) return;
  const onButton = e.target.closest?.("button, a, input, select");
  if (MOVE[e.key]) {
    keys.add(MOVE[e.key]);
    e.preventDefault();
  } else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W" || (e.key === " " && !onButton)) {
    jump();
    e.preventDefault();
  } else if ((e.key === "Enter" && !onButton) || e.key === "e" || e.key === "E") {
    if (!e.repeat) act();
    e.preventDefault();
  }
});
addEventListener("keyup", (e) => {
  if (MOVE[e.key]) keys.delete(MOVE[e.key]);
});
addEventListener("blur", () => keys.clear());
$("#act").onclick = () => {
  act();
};
document.querySelectorAll("[data-pad]").forEach((b) => {
  const k = b.dataset.pad,
    off = () => keys.delete(k);
  b.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    if (k === "jump") jump();
    else keys.add(k);
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((n) => b.addEventListener(n, off));
  b.addEventListener("click", (e) => {
    if (e.detail === 0 && k === "jump") jump();
    else if (e.detail === 0) {
      goal = clamp(me.x + (k === "right" ? 30 : -30), 5, scene().w - 5);
    }
  });
  b.addEventListener("contextmenu", (e) => e.preventDefault());
});
canvas.addEventListener("pointerdown", (e) => {
  // walk to a spot, or to a thing and use it
  if (dialog.open || sitting !== -1) return;
  const x = e.offsetX / px + camera,
    all = things();
  const hit = all
    .filter((o) => Math.abs(o.x - x) < (o.w || 14))
    .sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
  if (cat.scene === here && Math.abs(cat.x - x) < 9) {
    goal = clamp(cat.x - 6, 5, scene().w - 5);
    bound = followCat;
  } else {
    goal = clamp(hit ? hit.x : x, 5, scene().w - 5);
    bound = hit ? hit.act : null;
  }
  canvas.focus({ preventScroll: true });
});

/* ---------- frame around the game ---------- */
function openMap() {
  const travel = (label, scene, x) =>
    button(label, () => {
      after = () => enter(scene, x);
      shut();
    });
  open(
    t("Harita", "Map"),
    el("p", {
      className: "talk__lead",
      textContent: t("Yürümek istemezsen buradan git.", "Skip the walk and go straight there."),
    }),
    el(
      "div",
      { className: "map" },
      travel(t("Kıyı", "The shore"), "street", 90),
      travel(t("Çarşı", "The street"), "street", SHORE + 60),
      travel(t("Çatılar", "The rooftops"), "roofs"),
      travel(t("Misafir Apartmanı", "The guest house"), "street", HOME + 43),
      travel(t("42 salonu", "The 42 cluster"), "cluster"),
      travel(t("Atölye", "The workshop"), "workshop"),
      travel(t("İskele", "The pier"), "street", PIER + 100),
      travel(t("Sabah vapuru", "The morning ferry"), "cabin"),
      ...(allLit() ? [travel(t("Kız Kulesi", "The Maiden's Tower"), "tower")] : []),
    ),
    el("h3", { textContent: t("Dükkânlar", "Shops") }),
    el("div", { className: "map" }, ...PROJECTS.map((p) => button(p.name, () => shop(p.id)))),
  );
}
function help() {
  say(t("Nasıl gezilir", "How to get around"), [
    t(
      "Ok tuşları veya A ve D ile yürü, yukarı okla zıpla, E ile konuş ya da içeri gir. Telefonda alttaki düğmeleri kullan ya da gitmek istediğin yere dokun.",
      "Walk with the arrow keys or A and D, jump with the up arrow, talk or go in with E. On a phone use the buttons below, or tap where you want to go.",
    ),
    t(
      "Şehirde yedi kayıp ışık var. Bir de seni bir yere götürmek isteyen turuncu bir kedi.",
      "Seven lost lights are out there, and an orange cat that wants to show you something.",
    ),
  ]);
}
function labels() {
  root.lang = lang;
  document.title = t("Şehre in | Mustafa Onur Çakal", "Walk the city | Mustafa Onur Çakal");
  const set = (id, tr, en) => {
    $(id).textContent = t(tr, en);
  };
  $("#home").href = lang === "en" ? "/en/" : "/";
  set("#home", "← Portfolyo", "← Portfolio");
  set("#map", "Harita", "Map");
  set("#help", "Yardım", "Help");
  set("#talk-close", "Kapat", "Close");
  set("#lang", "EN", "TR");
  set("#sound", sound ? "Sesi kapat" : "Sesi aç", sound ? "Sound off" : "Sound on");
  set("#motion", still ? "Hareketi başlat" : "Hareketi durdur", still ? "Start motion" : "Stop motion");
  $("#lang").setAttribute("aria-label", lang === "tr" ? "Switch to English" : "Türkçeye geç");
  $("#place").textContent = pick(scene().name);
  canvas.setAttribute("aria-label", pick(scene().name));
  document.querySelector('[data-pad="left"]').setAttribute("aria-label", t("Sola yürü", "Walk left"));
  document.querySelector('[data-pad="right"]').setAttribute("aria-label", t("Sağa yürü", "Walk right"));
  document.querySelector('[data-pad="jump"]').setAttribute("aria-label", t("Zıpla", "Jump"));
  const lit = night().lights.length;
  $("#lights").textContent = t(`${lit} / 7 ışık`, `${lit} / 7 lights`);
  if (near) $("#act").textContent = pick(near.name);
}
$("#map").onclick = openMap;
$("#help").onclick = help;
$("#lang").onclick = () => {
  lang = lang === "tr" ? "en" : "tr";
  keep("lang", lang);
  labels();
};
$("#sound").onclick = () => {
  sound = toggleSound();
  setPlace(pickSound());
  labels();
};
$("#motion").onclick = () => {
  still = !still;
  root.classList.toggle("still", still);
  keep("motion", still ? "off" : "on");
  labels();
};
onNight(() => labels());

/* ---------- begin ---------- */
const DOOR = { kule: "tower", cati: "roofs", salon: "cluster", atolye: "workshop", vapur: "cabin" },
  first = DOOR[query.get("yer")];
if (first && (first !== "tower" || allLit())) here = first;
me.x = scene().start;
cabin.setProgress(0.12);
resize();
visit(here);
setPlace(pickSound());
labels();
if (query.get("gece")) {
  if (query.get("gece") === "42") cluster.setWake(true);
  if (query.get("gece") === "sis") weather = "fog";
} else if (here === "cluster") cluster.setWake(isTheHour(istanbulNow()));
addEventListener("resize", resize);
draw(0);
requestAnimationFrame(frame);
canvas.focus({ preventScroll: true });
if (!read("town-help")) {
  keep("town-help", "1");
  help();
}
istanbulSky().then((s) => {
  if (s && !weather) weather = s;
});
loadSnapshot()
  .then((d) => {
    stories = makeStories(d);
  })
  .catch(() => {
    /* the angler has a line for this */
  });
fetch("/data/notes.json")
  .then((r) => (r.ok ? r.json() : []))
  .then((n) => {
    notes = Array.isArray(n) ? n.slice(0, 30) : [];
  })
  .catch(() => {
    /* dark windows */
  });
