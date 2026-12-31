// Time travel through the neighbourhood, and one for any GitHub username.
import { createMap } from "./map.js?v=302d4ca11e";

const DAY = 86400000,
  GRAPH = "https://github-contributions-api.jogruber.de/v4/";

function weeksOf(contributions) {
  const days = contributions.filter((d) => Date.parse(d.date) <= Date.now()).sort((a, b) => (a.date < b.date ? -1 : 1)),
    weeks = new Map();
  days.forEach((d) => {
    const t = Date.parse(d.date),
      start = new Date(t - ((new Date(t).getUTCDay() + 6) % 7) * DAY).toISOString().slice(0, 10);
    if (!weeks.has(start)) weeks.set(start, { start, days: [], count: 0 });
    const w = weeks.get(start);
    w.days.push(d);
    w.count += d.count;
  });
  return [...weeks.values()].slice(-53);
}

// ctx: { t, dateText, still, tip(text, x, y), hideTip }
export function createLab(root, ctx) {
  const $ = (s) => root.querySelector(s);
  const canvas = $("canvas"),
    range = $("input[type=range]"),
    out = $("output"),
    play = $("[data-play]"),
    form = $("form"),
    name = $("[data-user]"),
    status = $("[role=status]"),
    save = $("[data-save]"),
    back = $("[data-back]");
  const city = createMap(canvas),
    { t } = ctx;
  let mine = [],
    weeks = [],
    user = null,
    playing = 0,
    message = null;

  function show(i) {
    range.value = i;
    city.showUntil(weeks, i);
    const n = weeks.slice(0, i + 1).reduce((s, w) => s + w.count, 0),
      week = weeks[i];
    if (!week) return;
    out.textContent = `${ctx.dateText(week.start, { day: "numeric", month: "long", year: "numeric" })}, ${user ? t(`${n} katkı`, `${n} contributions`) : t(`${n} commit`, `${n} commits`)}`;
    range.setAttribute("aria-valuetext", out.textContent);
    if (ctx.still()) city.draw(4000);
  }
  function stop() {
    clearInterval(playing);
    playing = 0;
    label();
  }
  function start() {
    if (weeks.length < 2) return;
    let i = Number(range.value) >= weeks.length - 1 ? 0 : Number(range.value);
    show(i);
    clearInterval(playing);
    playing = setInterval(() => {
      if (++i >= weeks.length) return stop();
      show(i);
    }, 110);
    label();
  }
  const say = (tr, en) => {
    message = [tr, en];
    status.textContent = t(tr, en);
  };
  function label() {
    play.textContent = playing ? t("Durdur", "Pause") : t("Mahalleyi kur", "Build it up");
    save.hidden = !user;
    back.hidden = !user;
    canvas.setAttribute(
      "aria-label",
      user
        ? t(`${user} için piksel mahalle haritası`, `Pixel neighbourhood map for ${user}`)
        : t(
            "Commit'lerimle büyüyen, yukarıdan görünen piksel mahalle",
            "A pixel neighbourhood from above, growing with my commits",
          ),
    );
  }
  function use(next, who) {
    stop();
    weeks = next;
    user = who;
    range.max = Math.max(0, weeks.length - 1);
    label();
    if (ctx.still()) show(weeks.length - 1);
    else {
      range.value = weeks.length - 1;
      start();
    }
  }

  range.addEventListener("input", () => {
    stop();
    show(Number(range.value));
  });
  play.onclick = () => (playing ? stop() : start());
  back.onclick = () => {
    say("", "");
    name.value = "";
    use(mine, null);
    play.focus();
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const who = name.value.trim().replace(/^@/, "");
    if (!/^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(who))
      return say("Geçerli bir GitHub kullanıcı adı yaz.", "Enter a valid GitHub username.");
    say("Katkılar okunuyor...", "Reading contributions...");
    try {
      const res = await fetch(`${GRAPH}${encodeURIComponent(who)}?y=last`, { signal: AbortSignal.timeout(12000) });
      if (res.status === 404) return say("Bu adda bir GitHub hesabı bulunamadı.", "No GitHub account with that name.");
      if (!res.ok) throw new Error(res.status);
      const list = weeksOf((await res.json()).contributions || []),
        total = list.reduce((s, w) => s + w.count, 0);
      if (!total)
        return say(
          "Son bir yılda herkese açık katkı yok, mahalle boş kalırdı.",
          "No public contributions in the last year, so there would be nothing to build.",
        );
      use(list, who);
      say(`${who}: son bir yılda ${total} katkı.`, `${who}: ${total} contributions in the last year.`);
    } catch {
      say(
        "GitHub verisi şu an alınamıyor. Biraz sonra yeniden dene.",
        "GitHub data is not available right now. Try again shortly.",
      );
    }
  });
  save.onclick = async () => {
    const w = 1200,
      h = 675,
      small = document.createElement("canvas"),
      big = document.createElement("canvas"),
      g = big.getContext("2d");
    const pic = createMap(small, { size: { width: w, height: h - 252 } });
    pic.showUntil(weeks, weeks.length - 1);
    pic.draw(4000);
    big.width = w;
    big.height = h;
    g.imageSmoothingEnabled = false;
    g.fillStyle = "#0a1420";
    g.fillRect(0, 0, w, h);
    g.drawImage(small, 0, 192, w, h - 252);
    await document.fonts.load('600 92px "Handjet"').catch(() => {});
    g.fillStyle = "#fff";
    g.textBaseline = "top";
    g.font = '600 92px "Handjet", monospace';
    g.fillText(user, 48, 36, w - 96);
    g.font = '500 27px "Instrument Sans", sans-serif';
    g.fillText(
      t(
        `Her ev bir katkı. Son bir yılda ${weeks.reduce((s, x) => s + x.count, 0)}.`,
        `Every house is a contribution. ${weeks.reduce((s, x) => s + x.count, 0)} in the last year.`,
      ),
      50,
      140,
    );
    g.textAlign = "right";
    g.fillText("onurcakal.com", w - 44, h - 46);
    big.toBlob((blob) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `mahalle-${user}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    }, "image/png");
  };
  canvas.addEventListener("pointermove", (e) => {
    const hit = city.hit(e.clientX, e.clientY);
    if (hit?.start) ctx.tip(`${ctx.dateText(hit.start)}: ${hit.count}`, hit.left, hit.top);
    else ctx.hideTip();
  });
  canvas.addEventListener("pointerleave", ctx.hideTip);

  return {
    scene: { resize: city.resize, draw: city.draw, moves: true },
    setWeeks(next) {
      mine = next;
      if (user) return;
      weeks = next;
      range.max = weeks.length - 1;
      if (!playing) show(weeks.length - 1);
    },
    stop,
    refreshText() {
      label();
      if (message) status.textContent = t(...message);
      if (weeks.length) show(Number(range.value));
    },
  };
}
