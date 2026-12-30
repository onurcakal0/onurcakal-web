// Small things to try inside a project card. Each function returns one element.
export const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
export const button = (text, onclick, className = "btn btn--quiet") =>
  el("button", { type: "button", textContent: text, onclick, className });
export const frame = (title, note, ...kids) =>
  el(
    "section",
    { className: "try" },
    el("h4", { textContent: title }),
    el("p", { className: "try__note", textContent: note }),
    ...kids,
  );

/* HangiEasy: one question at a time */
const QUESTIONS = [
  {
    q: ["Yüzölçümü en büyük ilimiz hangisi?", "Which Turkish province is the largest by area?"],
    a: ["Ankara", "Konya", "Sivas", "Erzurum"],
    ok: 1,
  },
  {
    q: ["Boğaz'ın ilk köprüsü hangi yıl açıldı?", "When did the first Bosphorus bridge open?"],
    a: ["1963", "1973", "1983", "1988"],
    ok: 1,
  },
  {
    q: ["35 hangi ilin plaka kodu?", "Which province has the plate code 35?"],
    a: ["İzmir", "Bursa", "Antalya", "Adana"],
    ok: 0,
  },
  {
    q: ["Galata Kulesi hangi ilçede?", "Which district is the Galata Tower in?"],
    a: ["Fatih", "Beşiktaş", "Beyoğlu", "Üsküdar"],
    ok: 2,
  },
];
function quiz(t) {
  let at = 0,
    score = 0;
  const ask = el("p", { className: "quiz__q" }),
    list = el("div", { className: "quiz__a" }),
    say = el("p", { className: "try__say" });
  const next = button(
    "",
    () => {
      at = (at + 1) % QUESTIONS.length;
      if (!at) score = 0;
      show();
      list.firstChild.focus({ preventScroll: true });
    },
    "btn btn--line",
  );
  say.setAttribute("role", "status");
  function show() {
    const { q, a, ok } = QUESTIONS[at];
    ask.textContent = t(...q);
    say.textContent = "";
    next.hidden = true;
    list.replaceChildren(
      ...a.map((text, i) =>
        button(text, () => {
          const right = i === ok;
          score += right;
          [...list.children].forEach((b, k) => {
            b.disabled = true;
            if (k === ok) b.classList.add("is-right");
            else if (k === i) b.classList.add("is-wrong");
          });
          const end = at === QUESTIONS.length - 1;
          say.textContent =
            (right
              ? t("Doğru! +10 XP.", "Correct! +10 XP.")
              : t(`Olmadı, cevap ${a[ok]}.`, `Not quite, it's ${a[ok]}.`)) +
            (end ? t(` ${QUESTIONS.length} soruda ${score} doğru.`, ` ${score} of ${QUESTIONS.length} right.`) : "");
          next.textContent = end ? t("Baştan başla", "Start again") : t("Sonraki soru", "Next question");
          next.hidden = false;
          next.focus({ preventScroll: true });
        }),
      ),
    );
  }
  show();
  return frame(
    t("Bir soru çöz", "Answer a question"),
    t("Sitedeki testlerin küçük bir örneği.", "A small taste of the quizzes on the site."),
    ask,
    list,
    el("div", { className: "try__foot" }, next, say),
  );
}

/* Ev Kıraathanesi: catch the card on the table */
const SUITS = ["♠", "♥", "♦", "♣"],
  RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Q", "K"]; // no jack: it takes everything
const rnd = (n) => Math.floor(Math.random() * n);
function cards(t) {
  const names = t(["maça", "kupa", "karo", "sinek"], ["spades", "hearts", "diamonds", "clubs"]);
  const table = el("div", { className: "deal__table" }),
    hand = el("div", { className: "deal__hand" }),
    say = el("p", { className: "try__say" });
  const face = (c, tag, props) => {
    const n = el(
      tag,
      { className: `card${c.s === 1 || c.s === 2 ? " card--red" : ""}`, ...props },
      el("b", { textContent: RANKS[c.r] }),
      el("span", { textContent: SUITS[c.s] }),
    );
    n.setAttribute("aria-label", `${names[c.s]} ${RANKS[c.r]}`);
    return n;
  };
  const again = button(
    t("Yeniden dağıt", "Deal again"),
    () => {
      deal();
      hand.firstChild.focus({ preventScroll: true });
    },
    "btn btn--line",
  );
  say.setAttribute("role", "status");
  function deal() {
    const ground = { r: rnd(RANKS.length), s: rnd(4) },
      slot = rnd(4),
      used = new Set([ground.r]);
    const mine = Array.from({ length: 4 }, (_, i) => {
      if (i === slot) return { r: ground.r, s: (ground.s + 1 + rnd(3)) % 4 };
      let r;
      do r = rnd(RANKS.length);
      while (used.has(r));
      used.add(r);
      return { r, s: rnd(4) };
    });
    say.textContent = t(
      `Yerde ${RANKS[ground.r]} var. Pişti yapacak kartı at.`,
      `A ${RANKS[ground.r]} is on the table. Play the card that makes a pişti.`,
    );
    again.hidden = true;
    const down = face(ground, "div", {});
    down.setAttribute("role", "img");
    table.replaceChildren(down);
    hand.replaceChildren(
      ...mine.map((c, i) => {
        const n = face(c, "button", { type: "button" });
        n.style.setProperty("--k", i - 1.5);
        n.onclick = () => {
          const hit = c.r === ground.r,
            thrown = face(c, "div", {});
          thrown.classList.add("card--thrown");
          thrown.setAttribute("role", "img");
          table.append(thrown);
          [...hand.children].forEach((b) => {
            b.disabled = true;
          });
          n.classList.add("is-gone");
          table.classList.toggle("is-hit", hit);
          say.textContent = hit
            ? t("Pişti! 10 puan. Kemal çay ısmarlıyor.", "Pişti! 10 points. Kemal is buying the tea.")
            : t(`Tutmadı, ${RANKS[ground.r]} atman lazımdı.`, `No match, you needed a ${RANKS[ground.r]}.`);
          again.hidden = false;
          again.focus({ preventScroll: true });
        };
        return n;
      }),
    );
    table.classList.remove("is-hit");
  }
  deal();
  return frame(
    t("Bir pişti yap", "Make a pişti"),
    t("Yerdekiyle aynı sayıyı at, kartları topla.", "Match the number on the table to take the cards."),
    el("div", { className: "deal" }, table, hand),
    el("div", { className: "try__foot" }, again, say),
  );
}

/* Rich: two devices, newest change wins */
function sync(t) {
  const tasks = [
    t("50 soru çöz", "Solve 50 problems"),
    t("8 bardak su iç", "Drink 8 glasses of water"),
    t("Commit at", "Push a commit"),
  ];
  const devices = ["Mac", "iPhone"].map((name) => ({
    name,
    cells: tasks.map(() => ({ on: false, at: 0 })),
    boxes: [],
  }));
  let online = true,
    clock = 0,
    timer = 0;
  const say = el("p", { className: "try__say" }),
    wire = el("div", { className: "sync__wire" }, el("i")),
    box = el("div", { className: "sync" });
  say.setAttribute("role", "status");
  wire.setAttribute("aria-hidden", "true");
  const paint = () => {
    devices.forEach((d) =>
      d.boxes.forEach((b, i) => {
        b.checked = d.cells[i].on;
      }),
    );
    box.classList.toggle("is-off", !online);
  };
  function merge() {
    let moved = 0;
    tasks.forEach((_, i) => {
      const [a, b] = devices.map((d) => d.cells[i]);
      if (a.at === b.at) return;
      const win = a.at > b.at ? a : b;
      devices.forEach((d) => {
        d.cells[i] = { ...win };
      });
      moved++;
    });
    paint();
    if (moved)
      say.textContent = t(
        `${moved} değişiklik eşitlendi, en yenisi kazandı.`,
        `${moved} change${moved > 1 ? "s" : ""} synced, the newest won.`,
      );
  }
  const send = () => {
    wire.classList.remove("is-busy");
    void wire.offsetWidth;
    wire.classList.add("is-busy");
    clearTimeout(timer);
    timer = setTimeout(merge, 420);
  };
  devices.forEach((d) => {
    const list = el(
      "ul",
      {},
      ...tasks.map((text, i) => {
        const input = el("input", {
          type: "checkbox",
          onchange: () => {
            d.cells[i] = { on: input.checked, at: ++clock };
            if (online) send();
            else say.textContent = t("Bağlantı yok, değişiklik bekliyor.", "Offline, the change is waiting.");
          },
        });
        d.boxes.push(input);
        return el("li", {}, el("label", {}, input, " ", el("span", { textContent: text })));
      }),
    );
    const part = el(
      "div",
      { className: `sync__dev sync__dev--${d.name.toLowerCase()}` },
      el("strong", { textContent: d.name }),
      list,
    );
    part.setAttribute("role", "group");
    part.setAttribute("aria-label", d.name);
    box.append(part);
    if (d.name === "Mac") box.append(wire);
  });
  const wifi = button(t("Wi-Fi'ı kapat", "Turn Wi-Fi off"), () => {
    online = !online;
    wifi.textContent = online ? t("Wi-Fi'ı kapat", "Turn Wi-Fi off") : t("Wi-Fi'ı aç", "Turn Wi-Fi on");
    paint();
    if (online) send();
    else {
      clearTimeout(timer);
      say.textContent = t(
        "İki cihazda farklı şeyler işaretle, sonra Wi-Fi'ı aç.",
        "Tick different things on each device, then turn Wi-Fi on.",
      );
    }
  });
  return frame(
    t("Eşitlemeyi dene", "Try the sync"),
    t("Bir cihazda işaretle, ötekine bak.", "Tick on one device and watch the other."),
    box,
    el("div", { className: "try__foot" }, wifi, say),
  );
}

const MOMENTS = { hangieasy: quiz, evkiraathanesi: cards, rich: sync },
  made = new Map();
/** Kept per language, so a redraw of the project list does not reset a game in progress. */
export function moment(id, lang) {
  if (!MOMENTS[id]) return "";
  const key = id + lang;
  if (!made.has(key))
    made.set(
      key,
      MOMENTS[id]((tr, en) => (lang === "tr" ? tr : en)),
    );
  return made.get(key);
}
