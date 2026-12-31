// Games that live only in the walkable city: penalties, a story machine and a poster table.
import { el, button, frame } from "./moments.js?v=302d4ca11e";

const pickOne = (list) => list[Math.floor(Math.random() * list.length)];
const status = () => {
  const n = el("p", { className: "try__say" });
  n.setAttribute("role", "status");
  return n;
};

/* Komplike Futbol: five penalties against a keeper who remembers */
export function penalty(t) {
  const names = [
    ["Sol üst", "Top left"],
    ["Orta üst", "Top middle"],
    ["Sağ üst", "Top right"],
    ["Sol alt", "Bottom left"],
    ["Orta alt", "Bottom middle"],
    ["Sağ alt", "Bottom right"],
  ];
  const goal = el("div", { className: "goal" }),
    keeper = el("i", { className: "goal__keeper" }),
    ball = el("i", { className: "goal__ball" }),
    say = status(),
    tally = el("p", { className: "goal__tally" });
  let shots = [],
    goals = 0;
  const again = button(
    t("Yeniden başla", "Start again"),
    () => {
      shots = [];
      goals = 0;
      reset();
      goal.querySelector("button").focus({ preventScroll: true });
    },
    "btn btn--line",
  );
  const spot = (n, i) => {
    n.style.left = `${16.7 + (i % 3) * 33.3}%`;
    n.style.top = `${i < 3 ? 27 : 72}%`;
  };
  const zones = names.map((name, i) => button(t(...name), () => shoot(i), "goal__zone"));
  goal.append(...zones, keeper, ball);
  function reset() {
    ball.style.left = "50%";
    ball.style.top = "128%";
    keeper.style.left = "50%";
    keeper.style.top = "60%";
    zones.forEach((z) => {
      z.disabled = false;
    });
    again.hidden = true;
    tally.textContent = "○○○○○";
    say.textContent = t(
      "Köşeni seç. Kaleci alışkanlıklarını ezberliyor.",
      "Pick your corner. The keeper learns your habits.",
    );
  }
  function shoot(i) {
    // He guesses your favourite corner more often the more you use it.
    const guess = shots.length && Math.random() < 0.55 ? pickOne(shots).zone : Math.floor(Math.random() * 6),
      hit = guess !== i;
    zones.forEach((z) => {
      z.disabled = true;
    });
    spot(ball, i);
    spot(keeper, guess);
    shots.push({ zone: i, hit });
    goals += hit;
    tally.textContent = Array.from({ length: 5 }, (_, k) => (k < shots.length ? (shots[k].hit ? "●" : "×") : "○")).join(
      "",
    );
    tally.setAttribute(
      "aria-label",
      t(`${shots.length} atışta ${goals} gol`, `${goals} goals from ${shots.length} shots`),
    );
    const end = shots.length === 5;
    say.textContent =
      (hit
        ? pickOne([
            t("Gol!", "Goal!"),
            t("Ağlar havalandı!", "Back of the net!"),
            t("Kaleci bakakaldı.", "The keeper just watched."),
          ])
        : pickOne([
            t("Kurtardı! Orayı bekliyordu.", "Saved! He was waiting there."),
            t("Kaleci okudu.", "He read that one."),
          ])) + (end ? t(` 5 atışta ${goals} gol.`, ` ${goals} out of 5.`) : "");
    if (end) {
      again.hidden = false;
      again.focus({ preventScroll: true });
      return;
    }
    setTimeout(() => {
      if (shots.length === 5 || !shots.length) return;
      zones.forEach((z) => {
        z.disabled = false;
      });
      ball.style.left = "50%";
      ball.style.top = "128%";
      keeper.style.left = "50%";
      keeper.style.top = "60%";
      zones[i].focus({ preventScroll: true });
    }, 900);
  }
  reset();
  return frame(
    t("Beş penaltı", "Five penalties"),
    t("Maç verisi hazır, sıra sende.", "The match data is ready. Your turn."),
    goal,
    el("div", { className: "try__foot" }, tally, again, say),
  );
}

/* Hangi Hikaye: a small episode out of three choices */
const CAST = [
  [["Saat tamircisi Nuri", "Nuri the clockmaker"], "#5b8ac2"],
  [["Taksici Leyla", "Leyla the taxi driver"], "#c25b6e"],
  [["Gece bekçisi Cemal", "Cemal the night guard"], "#6fa58a"],
];
const PLACE = [
  [
    ["boş vapurda", "on the empty ferry"],
    ["#142347", "#2d4a7c"],
  ],
  [
    ["kapanan çay bahçesinde", "in the closing tea garden"],
    ["#2a2140", "#5d3d62"],
  ],
  [
    ["42'nin salonunda", "in the cluster at 42"],
    ["#10202a", "#1f5450"],
  ],
];
const TWIST = [
  {
    name: ["Yedi dakika geri", "Seven minutes back"],
    tr: (c, p) => [
      `${c}, ${p} saatine bakar: 00.42.`,
      "Yedi dakika sonra yeniden bakar. Yine 00.42.",
      'Karşısında oturan kişi fısıldar: "Bunu altıncı kez soruyorsun."',
      "Işıklar söner. Saat işlemeye başlar, ama geriye doğru.",
    ],
    en: (c, p) => [
      `${c} checks the time ${p}: 00:42.`,
      "Seven minutes later it is still 00:42.",
      'The person opposite whispers: "That is the sixth time you have asked."',
      "The lights go out. The clock starts again, backwards.",
    ],
  },
  {
    name: ["Tanıdık bir ses", "A familiar voice"],
    tr: (c, p) => [
      `${c}, ${p} çalan bir telefon bulur.`,
      "Açar. Karşıdaki ses kendi sesidir.",
      '"Sakın arkanı dönme" der ses, "ben döndüm."',
      "Telefon kapanır. Arkadaki kapı yavaşça açılır.",
    ],
    en: (c, p) => [
      `${c} finds a phone ringing ${p}.`,
      "The voice on the other end is their own.",
      '"Don\'t turn around," it says. "I did."',
      "The line goes dead. Behind them a door slowly opens.",
    ],
  },
  {
    name: ["Kayıp kedi", "The missing cat"],
    tr: (c, p) => [
      `${c}, ${p} turuncu bir kedi görür.`,
      "Boynundaki künyede bir adres yazar: kendi evi.",
      "Oysa hiç kedisi olmamıştır.",
      'Eve varınca kapıyı kedi açar: "Geç kaldın."',
    ],
    en: (c, p) => [
      `${c} meets an orange cat ${p}.`,
      "The tag on its neck has an address: their own home.",
      "They have never had a cat.",
      'At home, the cat opens the door: "You\'re late."',
    ],
  },
];
export function story(t) {
  let who = 0,
    where = 0,
    turn = 0,
    line = 0,
    lines = [];
  const stage = el("div", { className: "tale" }),
    pic = el("canvas", { width: 96, height: 54 }),
    text = el("p", { className: "tale__line" }),
    say = status();
  pic.setAttribute("aria-hidden", "true");
  text.setAttribute("role", "status");
  stage.append(pic, text);
  const row = (label, list, set) => {
    const id = `tale-${Math.random().toString(36).slice(2)}`,
      s = el(
        "select",
        { id, onchange: () => set(s.selectedIndex) },
        ...list.map((o) => el("option", { textContent: t(...o) })),
      );
    const l = el("label", { textContent: label });
    l.htmlFor = id;
    return el("div", {}, l, s);
  };
  function draw() {
    const g = pic.getContext("2d"),
      [a, b] = PLACE[where][1],
      box = (c, ...r) => {
        g.fillStyle = c;
        g.fillRect(...r);
      },
      dark = line === lines.length - 1;
    box(a, 0, 0, 96, 54);
    box(b, 0, 36, 96, 18);
    for (let i = 0; i < 26; i++) box("#ffcf7a", (i * 37) % 96, (i * 13) % 28, 1, 1);
    if (where === 0) {
      box("#d8cfbd", 0, 0, 96, 5);
      [4, 36, 68].forEach((x) => {
        box("#7a4c30", x, 7, 26, 20);
        box(a, x + 2, 9, 22, 16);
      });
    } else if (where === 1) {
      box("#1c3a30", 0, 6, 96, 6);
      for (let x = 2; x < 96; x += 9) box("#ffcf7a", x, 12 + (x % 2), 2, 2);
      box("#94603d", 60, 34, 22, 2);
      box("#6a4029", 70, 36, 2, 9);
    } else
      [6, 38, 70].forEach((x) => {
        box("#c7ced8", x, 14, 22, 15);
        box("#0b1220", x + 1, 15, 20, 12);
        box("#7fe6a8", x + 3, 17, 9, 1);
        box("#8fd3ff", x + 3, 20, 13, 1);
      });
    const x = 22 + line * 9;
    box(CAST[who][1], x, 32, 9, 11);
    box("#e0b48f", x + 1, 24, 7, 8);
    box("#231a22", x + 1, 22, 7, 4);
    box("#16121c", x + 1, 43, 3, 5);
    box("#16121c", x + 5, 43, 3, 5);
    if (turn === 2 && line > 0) {
      box("#e9a35a", 74, 40, 9, 5);
      box("#e9a35a", 80, 35, 5, 6);
      box("#e9a35a", 80, 33, 1, 2);
      box("#e9a35a", 84, 33, 1, 2);
    } else if (line > 1) {
      box("#0d0a1c", 76, 24, 9, 24);
      box("#0d0a1c", 77, 19, 7, 6);
      if (dark) {
        box("#ff6b5e", 78, 21, 2, 1);
        box("#ff6b5e", 81, 21, 2, 1);
      }
    }
    if (dark) {
      g.globalAlpha = 0.45;
      box("#05060f", 0, 0, 96, 54);
      g.globalAlpha = 1;
    }
  }
  function play() {
    lines = t(TWIST[turn].tr, TWIST[turn].en)(t(...CAST[who][0]), t(...PLACE[where][0]));
    line = 0;
    show();
  }
  function show() {
    text.textContent = lines[line];
    next.textContent = line < lines.length - 1 ? t("Devam", "Next") : t("Baştan oynat", "Play again");
    draw();
  }
  const next = button(
    "",
    () => {
      if (line < lines.length - 1) line++;
      else line = 0;
      show();
    },
    "btn btn--line",
  );
  const random = button(t("Rastgele bölüm", "Random episode"), () => {
    [who, where, turn] = [0, 0, 0].map(() => Math.floor(Math.random() * 3));
    [...form.querySelectorAll("select")].forEach((s, i) => {
      s.selectedIndex = [who, where, turn][i];
    });
    play();
  });
  const form = el(
    "div",
    { className: "tale__form" },
    row(
      t("Kim", "Who"),
      CAST.map((c) => c[0]),
      (i) => {
        who = i;
        play();
      },
    ),
    row(
      t("Nerede", "Where"),
      PLACE.map((p) => p[0]),
      (i) => {
        where = i;
        play();
      },
    ),
    row(
      t("Ne oluyor", "What happens"),
      TWIST.map((w) => w.name),
      (i) => {
        turn = i;
        play();
      },
    ),
  );
  play();
  return frame(
    t("Kendi bölümünü kur", "Make your own episode"),
    t("Üç seçim yap, dört sahnelik hikâyen hazır.", "Make three choices and get a story in four scenes."),
    form,
    stage,
    el("div", { className: "try__foot" }, next, random, say),
  );
}

/* Gate Academy: a poster in three moves */
export function poster(t) {
  const colors = [
      ["#2746d8", "#c9ff3d"],
      ["#17131d", "#ff978f"],
      ["#f3e9d8", "#a81f63"],
      ["#0b6a40", "#ffe27a"],
    ],
    shapes = [
      ["Kapı", "Door"],
      ["Güneş", "Sun"],
      ["Merdiven", "Stairs"],
      ["Dalga", "Wave"],
    ],
    words = [
      ["AÇ", "OPEN"],
      ["ÇİZ", "DRAW"],
      ["DENE", "TRY"],
      ["GECE", "NIGHT"],
    ];
  const now = [0, 0, 0],
    pic = el("canvas", { width: 600, height: 760, className: "poster" }),
    say = status();
  pic.setAttribute("role", "img");
  async function draw() {
    const g = pic.getContext("2d"),
      [bg, ink] = colors[now[0]],
      w = 600,
      h = 760;
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = ink;
    if (now[1] === 0)
      for (let i = 0; i < 6; i++) {
        g.globalAlpha = 1 - i * 0.14;
        g.lineWidth = 16;
        g.strokeStyle = ink;
        g.strokeRect(80 + i * 36, 80 + i * 26, 440 - i * 60, 460 - i * 52);
      }
    if (now[1] === 1)
      for (let i = 0; i < 12; i++) {
        const y = 80 + i * 36,
          half = Math.sqrt(Math.max(0, 210 ** 2 - (y - 290) ** 2));
        g.fillRect(300 - half, y, half * 2, 30 - i * 2);
      }
    if (now[1] === 2) for (let i = 0; i < 7; i++) g.fillRect(60 + i * 70, 500 - i * 62, 70, 40 + i * 62);
    if (now[1] === 3)
      for (let i = 0; i < 9; i++) {
        g.beginPath();
        g.lineWidth = 20 - i;
        g.strokeStyle = ink;
        for (let x = 0; x <= w; x += 10) {
          const y = 110 + i * 48 + Math.sin(x / 70 + i * 0.7) * 30;
          if (x) g.lineTo(x, y);
          else g.moveTo(x, y);
        }
        g.stroke();
      }
    g.globalAlpha = 1;
    await document.fonts.load('600 200px "Handjet"').catch(() => {});
    g.font = '600 190px "Handjet", monospace';
    g.textBaseline = "alphabetic";
    g.fillText(t(...words[now[2]]), 54, 700, 492);
    pic.setAttribute(
      "aria-label",
      t(
        `Afiş: ${shapes[now[1]][0]} ve "${words[now[2]][0]}" yazısı`,
        `Poster: ${shapes[now[1]][1].toLowerCase()} with the word "${words[now[2]][1]}"`,
      ),
    );
  }
  const step = (i, n) => () => {
    now[i] = (now[i] + 1) % n;
    draw();
  };
  const save = button(
    t("Afişi indir", "Download the poster"),
    () => {
      pic.toBlob((b) => {
        const a = el("a", { href: URL.createObjectURL(b), download: "afis.png" });
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        say.textContent = t("İndirildi, duvarına as.", "Downloaded. Hang it on your wall.");
      });
    },
    "btn btn--line",
  );
  draw();
  return frame(
    t("Afiş tezgâhı", "The poster table"),
    t("Rengi, biçimi ve sözü değiştir.", "Change the color, the shape and the word."),
    el(
      "div",
      { className: "poster__in" },
      pic,
      el(
        "div",
        { className: "poster__acts" },
        button(t("Renk", "Color"), step(0, 4)),
        button(t("Biçim", "Shape"), step(1, 4)),
        button(t("Söz", "Word"), step(2, 4)),
        save,
        say,
      ),
    ),
  );
}
