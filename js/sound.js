// The sound of each place, made in the browser. Silent until the visitor turns it on.
let ctx = null,
  master = null,
  hiss = null,
  place = "",
  on = false,
  timer = 0;
const beds = new Map();
const rnd = (a, b) => a + Math.random() * (b - a);

function noise() {
  // two seconds of soft noise, looped
  if (hiss) return hiss;
  hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = hiss.getChannelData(0);
  let v = 0;
  for (let i = 0; i < d.length; i++) {
    v = v * 0.97 + (Math.random() * 2 - 1) * 0.12;
    d[i] = v;
  }
  for (let i = 0; i < 2000; i++) {
    const t = i / 2000;
    d[i] = d[i] * t + d[d.length - 2000 + i] * (1 - t);
  }
  return hiss;
}
function wash(out, { type = "lowpass", freq, q = 0.7, gain, swell = 0, rate = 0.12 }) {
  const s = ctx.createBufferSource(),
    f = ctx.createBiquadFilter(),
    g = ctx.createGain();
  s.buffer = noise();
  s.loop = true;
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  g.gain.value = gain;
  s.connect(f).connect(g).connect(out);
  s.start(0, Math.random() * 2);
  if (swell) {
    const l = ctx.createOscillator(),
      a = ctx.createGain();
    l.frequency.value = rate;
    a.gain.value = gain * swell;
    l.connect(a).connect(g.gain);
    l.start();
  }
}
function hum(out, freq, gain, type = "sine") {
  const o = ctx.createOscillator(),
    g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.value = gain;
  o.connect(g).connect(out);
  o.start();
}
function tone(freq, { to = freq, length = 0.2, gain = 0.05, type = "sine", delay = 0 }) {
  const o = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime + delay;
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(to, t + length);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + length + 0.05);
}
const gulls = () => {
  for (let i = 0, n = 2 + Math.floor(rnd(0, 3)); i < n; i++)
    tone(rnd(1250, 1500), { to: rnd(760, 900), length: 0.26, gain: 0.018, type: "triangle", delay: i * 0.33 });
};
const keys = () => {
  for (let i = 0, n = 3 + Math.floor(rnd(0, 7)); i < n; i++)
    tone(rnd(1700, 2600), { to: 700, length: 0.03, gain: 0.014, type: "square", delay: i * rnd(0.09, 0.15) });
};
const bell = () =>
  [0, 0.28].forEach((delay) => {
    tone(1318, { length: 0.9, gain: 0.03, delay });
    tone(2637, { length: 0.5, gain: 0.012, delay });
  });

const PLACES = {
  shore: {
    bed: (o) => {
      wash(o, { freq: 420, gain: 0.75, swell: 0.6 });
      wash(o, { freq: 1500, gain: 0.12, swell: 0.8, rate: 0.17 });
    },
    now: gulls,
    chance: 0.12,
  },
  street: {
    bed: (o) => {
      wash(o, { type: "bandpass", freq: 520, q: 0.9, gain: 0.55, swell: 0.3, rate: 0.3 });
      hum(o, 55, 0.02);
    },
    now: bell,
    chance: 0.07,
  },
  workshop: {
    bed: (o) => {
      hum(o, 100, 0.008);
      wash(o, { freq: 220, gain: 0.25 });
    },
    now: keys,
    chance: 0.5,
  },
  roofs: {
    bed: (o) => {
      wash(o, { type: "bandpass", freq: 340, q: 2.2, gain: 0.95, swell: 0.7, rate: 0.09 });
      wash(o, { type: "bandpass", freq: 760, q: 4, gain: 0.35, swell: 0.9, rate: 0.13 });
    },
    now: () => tone(rnd(560, 640), { to: 420, length: 0.5, gain: 0.016, type: "triangle" }),
    chance: 0.05,
  },
  cluster: {
    bed: (o) => {
      hum(o, 118, 0.012);
      hum(o, 236, 0.004);
      wash(o, { freq: 700, gain: 0.3 });
    },
    now: keys,
    chance: 0.6,
  },
  cabin: {
    bed: (o) => {
      hum(o, 46, 0.09, "triangle");
      hum(o, 69, 0.03, "triangle");
      wash(o, { freq: 360, gain: 0.7, swell: 0.5 });
    },
    now: gulls,
    chance: 0.14,
  },
};
PLACES.pier = PLACES.shore;
PLACES.tower = PLACES.roofs;

function show() {
  if (!ctx) return;
  beds.forEach((g, name) => g.gain.setTargetAtTime(on && name === place ? 1 : 0, ctx.currentTime, 0.5));
  if (!on || !PLACES[place] || beds.has(place)) return;
  const g = ctx.createGain();
  g.gain.value = 0;
  g.connect(master);
  beds.set(place, g);
  PLACES[place].bed(g);
  g.gain.setTargetAtTime(1, ctx.currentTime, 0.7);
}
export function setPlace(next) {
  if (next === place) return;
  place = next;
  show();
}
export const soundOn = () => on;
/** Call from a click: browsers only start sound after one. */
export function toggleSound(next = !on) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!ctx) {
    ctx = new Ctx();
    master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(ctx.destination);
  }
  on = next;
  clearInterval(timer);
  if (on) {
    ctx.resume();
    timer = setInterval(() => {
      const p = PLACES[place];
      if (p && !document.hidden && Math.random() < p.chance) p.now();
    }, 1000);
    show();
  } else {
    show();
    setTimeout(() => {
      if (!on) ctx.suspend();
    }, 1500);
  }
  return on;
}
document.addEventListener("visibilitychange", () => {
  if (ctx && on) document.hidden ? ctx.suspend() : ctx.resume();
});
/** Short notes for finding things. */
export function chime(kind = "light") {
  if (!on || !ctx) return;
  (kind === "light" ? [784, 988, 1318] : kind === "meow" ? [] : [220, 196]).forEach((f, i) =>
    tone(f, { length: 0.7, gain: 0.05, delay: i * 0.09 }),
  );
  if (kind === "meow") {
    tone(620, { to: 880, length: 0.14, gain: 0.04, type: "triangle" });
    tone(880, { to: 480, length: 0.3, gain: 0.04, type: "triangle", delay: 0.13 });
  }
}
