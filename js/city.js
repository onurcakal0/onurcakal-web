// Pixel Istanbul, drawn at low resolution and scaled up by CSS.
// Each building on the near shore is one week. Each lit window is one commit.

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const PALETTES = {
  night: { sky: ["#060d1c", "#10244a", "#3a4a78"], star: 1, disk: "#f3e6c4", far: "#0d1a33", farLit: "#d99a45", bridge: "#3d5078", wall: ["#0a1220", "#101b2e"], roof: "#1c2b45", lit: "#ffb547", water: ["#13254a", "#070f20"], cloud: ["#44547c", "#25325a"] },
  day: { sky: ["#1c669e", "#4c9ac6", "#cfe5e4"], star: 0, disk: "#fff2c2", far: "#6b93a9", farLit: "#89adbf", bridge: "#dfeaea", wall: ["#1f3d52", "#28495f"], roof: "#45697f", lit: "#ffd27a", water: ["#3b8aac", "#1d5d80"], cloud: ["#f6faf8", "#b9d3dc"] },
  dusk: { sky: ["#252d5e", "#8c4577", "#ff9c4f"], star: 0.25, disk: "#ffe0a0", far: "#4a2b56", farLit: "#ffb05c", bridge: "#2f1e44", wall: ["#1a1230", "#241940"], roof: "#4b2f5c", lit: "#ffc266", water: ["#b05a63", "#2c2250"], cloud: ["#c96f7c", "#5f3a6e"] },
};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const css = (c) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (a, b = 0, c = 0) => {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

function blend(from, to, t) {
  const out = {};
  for (const key in from) {
    const a = from[key], b = to[key];
    if (typeof a === "number") out[key] = a + (b - a) * t;
    else if (Array.isArray(a)) out[key] = a.map((v, i) => mix(rgb(v), rgb(b[i]), t));
    else out[key] = mix(rgb(a), rgb(b), t);
  }
  return out;
}

const layer = (w, h) => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, w); c.height = Math.max(1, h);
  return c;
};

const FERRY = [
  "........kk........",
  "........yy........",
  "......wwyyww......",
  "...wwwwwwwwwwww...",
  "..wowowowowowoww..",
  ".wwwwwwwwwwwwwwww.",
  "wowowowowowowowoww",
  "kkkkkkkkkkkkkkkkkk",
  ".kkkkkkkkkkkkkkkk.",
];

export function createCity(canvas) {
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, px = 4, waterline = 0;
  let weeks = [], shown = [], unit = 6, left = 0;
  let progress = 0, theme = "night", light = 0, lightTarget = 0;
  let pal = null, bucket = "", sky, far, near, water, clouds = [], stars = [];
  let lit = 0, before = 0; // lit: 0..1, the windows switch on from left to right

  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    px = Math.max(3, Math.round(box.width / 360));
    W = Math.ceil(box.width / px);
    H = Math.ceil(box.height / px);
    canvas.width = W; canvas.height = H;
    waterline = Math.round(H * 0.83);
    stars = Array.from({ length: Math.round((W * H) / 700) }, (_, i) => ({
      x: Math.floor(hash(i, 1) * W), y: Math.floor(hash(i, 2) ** 1.4 * waterline * 0.75), s: hash(i, 3),
    }));
    const small = W < 200;
    clouds = [
      { x: 0.1, y: 0.13, w: 46, h: 13, v: 1.1 }, { x: 0.52, y: 0.08, w: 62, h: 17, v: 0.7 },
      { x: 0.82, y: 0.2, w: 40, h: 11, v: 1.4 }, { x: 0.33, y: 0.27, w: 34, h: 9, v: 1.8 },
      { side: -1, y: 0.16, w: 150, h: 52 }, { side: 1, y: 0.05, w: 170, h: 58 },
      { side: -1, y: 0.52, w: 170, h: 56 }, { side: 1, y: 0.44, w: 150, h: 54 },
    ].map((c, i) => ({ ...c, id: i, w: small ? Math.round(c.w * 0.6) : c.w, h: small ? Math.round(c.h * 0.7) : c.h }));
    layout();
    bucket = "";
  }

  function layout() {
    const count = Math.min(weeks.length || 53, Math.floor(W / 6));
    shown = weeks.slice(-count);
    unit = Math.floor(W / count);
    left = Math.floor((W - unit * count) / 2);
    const cols = Math.max(1, Math.floor((unit - 2) / 2));
    shown = shown.map((week, i) => {
      const floors = Math.ceil(week.count / cols);
      const height = week.count ? floors * 2 + 3 : 3 + Math.floor(hash(i, 9) * 5);
      return { ...week, i, cols, x: left + i * unit, w: unit - (hash(i, 4) > 0.5 ? 1 : 0), h: Math.min(height, Math.round(H * 0.6)) };
    });
  }

  function paintSky() {
    sky = layer(W, waterline);
    const c = sky.getContext("2d"), img = c.createImageData(W, waterline), steps = 18;
    const lut = Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps;
      return t < 0.5 ? mix(pal.sky[0], pal.sky[1], t * 2) : mix(pal.sky[1], pal.sky[2], (t - 0.5) * 2);
    });
    for (let y = 0; y < waterline; y++) {
      for (let x = 0; x < W; x++) {
        const v = (y / waterline) ** 1.25 * (steps - 1) + BAYER[(y & 3) * 4 + (x & 3)] / 16;
        const col = lut[Math.min(steps, Math.floor(v))], o = (y * W + x) * 4;
        img.data[o] = col[0]; img.data[o + 1] = col[1]; img.data[o + 2] = col[2]; img.data[o + 3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
  }

  function dome(c, cx, base, r) {
    for (let y = 0; y <= r; y++) {
      const half = Math.round(Math.sqrt(r * r - y * y));
      c.fillRect(cx - half, base - y, half * 2 + 1, 1);
    }
  }

  function paintFar() {
    far = layer(W, waterline);
    const c = far.getContext("2d"), k = clamp(H / 220, 0.6, 1.3), s = (v) => Math.round(v * k);
    const hill = (x) => s(17 + 8 * Math.sin(x * 0.021 + 1) + 5 * Math.sin(x * 0.057));
    c.fillStyle = css(pal.far);
    for (let x = 0; x < W; x++) c.fillRect(x, waterline - hill(x), 1, hill(x));
    // old town houses on the slope
    for (let x = 0; x < W; x += 4) c.fillRect(x, waterline - hill(x) - Math.floor(hash(x, 5) * 5), 3, 6);

    // imperial mosque
    const mx = Math.round(W * 0.3), mb = waterline - hill(mx) + 2;
    c.fillRect(mx - s(22), mb - s(12), s(44), s(14));
    dome(c, mx, mb - s(12), s(13));
    [-1, 1].forEach((d) => {
      dome(c, mx + d * s(15), mb - s(11), s(6));
      [[24, 44], [33, 36]].forEach(([dx, h]) => {
        const x = mx + d * s(dx);
        c.fillRect(x - 1, mb - s(h), 2, s(h) + 2);
        c.fillRect(x - 2, mb - s(h * 0.66), 4, 1);
        c.fillRect(x, mb - s(h) - 4, 1, 4);
      });
    });
    c.fillRect(mx, mb - s(29), 1, s(6));

    // Galata Tower
    const gx = Math.round(W * 0.47), gb = waterline - hill(gx) + 2, gw = s(9);
    c.fillRect(gx - (gw >> 1), gb - s(32), gw, s(34));
    c.fillRect(gx - (gw >> 1) - 1, gb - s(30), gw + 2, 2);
    for (let i = 0; i < s(11); i++) {
      const half = Math.round((gw / 2) * (1 - i / s(11)));
      c.fillRect(gx - half, gb - s(32) - i, half * 2 + 1, 1);
    }

    c.fillStyle = css(pal.farLit);
    for (let i = 0; i < W * 0.5; i++) {
      const x = Math.floor(hash(i, 6) * W), y = waterline - 2 - Math.floor(hash(i, 7) * (hill(x) - 3));
      c.fillRect(x, y, 1, 1);
    }
    for (let i = 0; i < 5; i++) c.fillRect(mx - s(18) + i * s(9), mb - s(6), 1, 2);
    [0, 1, 2].forEach((i) => c.fillRect(gx - 2 + i * 2, gb - s(26), 1, 2));

    // Bosphorus bridge
    const deck = waterline - s(20), top = deck - s(34), a = Math.round(W * 0.07), b = Math.round(W * 0.6);
    c.fillStyle = css(pal.bridge);
    c.fillRect(0, deck, W, 1);
    [a, b].forEach((x) => { c.fillRect(x - 2, top, 1, waterline - top); c.fillRect(x + 1, top, 1, waterline - top); for (let y = top + 3; y < waterline; y += 9) c.fillRect(x - 2, y, 4, 1); });
    for (let x = 0; x < W; x++) {
      let t;
      if (x < a) t = (x / a) ** 1.6; else if (x > b) t = clamp(1 - (x - b) / (b - a) * 1.9) ** 1.6; else t = ((x - (a + b) / 2) / ((b - a) / 2)) ** 2;
      const y = Math.round(deck - 2 - (deck - top - 2) * t);
      c.fillRect(x, y, 1, 1);
      if (x % 5 === 0 && y < deck) { c.globalAlpha = 0.45; c.fillRect(x, y, 1, deck - y); c.globalAlpha = 1; }
    }
    far.deck = deck;
  }

  function paintNear() {
    near = layer(W, waterline);
    const c = near.getContext("2d");
    shown.forEach((b) => {
      const y = waterline - b.h;
      c.fillStyle = css(pal.wall[b.i & 1]);
      c.fillRect(b.x, y, b.w, b.h);
      c.fillStyle = css(pal.roof);
      c.fillRect(b.x, y, b.w, 1);
      if (b.count > 14) { c.fillRect(b.x + (b.w >> 1), y - 4, 1, 4); }
      else if (hash(b.i, 8) > 0.6) c.fillRect(b.x + 1, y - 1, 2, 1);
    });
  }

  function paintWater() {
    const h = H - waterline;
    water = layer(W, h);
    const c = water.getContext("2d");
    for (let y = 0; y < h; y++) {
      c.fillStyle = css(mix(pal.water[0], pal.water[1], Math.round((y / h) * 6) / 6));
      c.fillRect(0, y, W, 1);
    }
    c.fillStyle = css(mix(pal.water[0], pal.sky[2], 0.35));
    for (let i = 0; i < W * 0.8; i++) c.fillRect(Math.floor(hash(i, 11) * W), Math.floor(hash(i, 12) ** 2 * h), 2 + Math.floor(hash(i, 13) * 5), 1);
  }

  function paintCloud(cloud) {
    const { w, h, id } = cloud, c = layer(w, h), g = c.getContext("2d");
    const puffs = Array.from({ length: 7 }, (_, i) => {
      const t = (i + 0.5) / 7, r = h * (0.28 + 0.3 * Math.sin(Math.PI * t) * (0.7 + 0.5 * hash(id, i)));
      return { x: t * (w - h * 0.6) + h * 0.3, y: h - r * 0.9, r };
    });
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!puffs.some((p) => (x - p.x) ** 2 + ((y - p.y) * 1.1) ** 2 < p.r * p.r) || y > h - 2) continue;
      const shade = y / h + (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.45;
      g.fillStyle = css(shade > 0.62 ? pal.cloud[1] : pal.cloud[0]);
      g.fillRect(x, y, 1, 1);
    }
    cloud.img = c;
  }

  function repaint() {
    const dusk = smooth(0.12, 0.6, progress);
    const key = `${Math.round(light * 16)}|${Math.round(dusk * 28)}`;
    if (key === bucket) return;
    bucket = key;
    const base = blend(PALETTES.night, PALETTES.day, Math.round(light * 16) / 16);
    const target = blend(PALETTES.dusk, PALETTES.dusk, 0), t = Math.round(dusk * 28) / 28;
    pal = {};
    for (const k in base) {
      const a = base[k], b = target[k];
      pal[k] = typeof a === "number" ? a + (b - a) * t : Array.isArray(a[0]) ? a.map((v, i) => mix(v, b[i], t)) : mix(a, b, t);
    }
    paintSky(); paintFar(); paintNear(); paintWater(); clouds.forEach(paintCloud);
  }

  function drawDisk() {
    const dusk = smooth(0.12, 0.6, progress), r = Math.round(clamp(H / 220, 0.6, 1.2) * 13);
    const cx = Math.round(W * (W < 200 ? 0.8 : 0.9)), cy = Math.round(H * (W < 200 ? 0.15 : 0.32) + dusk * H * 0.36);
    const cut = (1 - light) * (1 - dusk); // crescent at night, full disk otherwise
    ctx.fillStyle = css(pal.disk);
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      if (x * x + y * y > r * r) continue;
      const ox = x - r * 0.45 - (1 - cut) * r * 2, oy = y + r * 0.1;
      if (ox * ox + oy * oy < (r * 0.8) ** 2) continue;
      ctx.fillRect(cx + x, cy + y, 1, 1);
    }
  }

  function draw(time) {
    if (!W) return;
    const step = Math.min(250, Math.max(0, time - before)) / 40; // frames at 25 fps since the last draw
    before = time;
    light += (lightTarget - light) * (1 - 0.88 ** step);
    if (Math.abs(lightTarget - light) < 0.01) light = lightTarget;
    lit = Math.min(1, lit + 0.016 * step);
    repaint();
    const tick = Math.floor(time / 220);
    ctx.drawImage(sky, 0, 0);

    if (pal.star > 0.05) {
      stars.forEach((s, i) => {
        const twinkle = hash(i, tick >> 2) > 0.12 ? 1 : 0.3;
        ctx.globalAlpha = pal.star * (0.35 + 0.65 * s.s) * twinkle;
        ctx.fillStyle = "#fff";
        ctx.fillRect(s.x, s.y, 1, 1);
      });
      ctx.globalAlpha = 1;
    }
    drawDisk();

    clouds.filter((c) => !c.side).forEach((c) => {
      const span = W + c.w * 2, x = ((c.x * W + (time / 1000) * c.v + progress * 60 * c.v) % span) - c.w;
      ctx.drawImage(c.img, Math.round(x), Math.round(c.y * H - progress * 14));
    });

    const farShift = Math.round(progress * H * 0.03), nearShift = 0;
    ctx.drawImage(far, 0, farShift);
    // cars on the bridge
    for (let i = 0; i < 14; i++) {
      const dir = i % 2 ? 1 : -1, x = (((hash(i, 21) * W + dir * (time / 1000) * (5 + hash(i, 22) * 5)) % W) + W) % W;
      ctx.fillStyle = dir > 0 ? "#fff3d0" : "#ff6b5e";
      ctx.fillRect(Math.floor(x), far.deck - 1 + farShift, 2, 1);
    }

    ctx.drawImage(near, 0, nearShift);
    const lights = css(pal.lit), dim = css(mix(pal.lit, pal.wall[0], 0.45));
    shown.forEach((b) => {
      if (!b.count || b.i / shown.length > lit * 1.15) return;
      const rows = Math.floor((b.h - 3) / 2);
      for (let n = 0; n < b.count; n++) {
        const row = Math.floor(n / b.cols);
        if (row >= rows) break;
        ctx.fillStyle = hash(b.i, n, tick >> 4) > 0.94 ? dim : lights;
        ctx.fillRect(b.x + 1 + (n % b.cols) * 2, waterline - 3 - row * 2, 1, 1);
      }
    });

    ctx.drawImage(water, 0, waterline);
    const depth = H - waterline;
    ctx.fillStyle = lights;
    shown.forEach((b) => {
      if (!b.count || b.i / shown.length > lit * 1.15) return;
      const reach = Math.min(depth, 3 + b.h * 0.5);
      for (let y = 1; y < reach; y++) {
        if (hash(b.i, y, tick) > 0.42 * (1 - y / reach) + 0.06) continue;
        ctx.globalAlpha = 0.85 * (1 - y / reach) + 0.12;
        ctx.fillRect(b.x + Math.floor(hash(y, b.i, tick >> 1) * 4) - 1, waterline + y, 2 + Math.floor(hash(b.i, y) * 3), 1);
      }
    });
    ctx.globalAlpha = 1;

    // ferry
    const fx = Math.round(((time / 1000) * 5 + W * 0.18) % (W + 60)) - 30, fy = waterline + Math.round(depth * 0.3) - 8;
    const paint = { w: light > 0.5 ? "#f7faf8" : "#c9d3dd", k: "#0b1320", y: "#e8a02c", o: "#ffcf7a" };
    FERRY.forEach((line, y) => [...line].forEach((ch, x) => { if (paint[ch]) { ctx.fillStyle = paint[ch]; ctx.fillRect(fx + x, fy + y, 1, 1); } }));
    ctx.fillStyle = "rgba(255,255,255,.35)";
    for (let i = 0; i < 9; i++) if (hash(i, tick) > 0.4) ctx.fillRect(fx - 2 - i * 2, fy + 9, 2, 1);

    // cloud bank closes over the city, then opens on the portrait
    const close = smooth(0.06, 0.34, progress) * (1 - smooth(0.42, 0.72, progress));
    if (close > 0.001) clouds.filter((c) => c.side).forEach((c) => {
      const out = c.side < 0 ? -c.w - 4 : W + 4, inside = c.side < 0 ? W * 0.5 - c.w * 0.86 : W * 0.5 - c.w * 0.14;
      ctx.drawImage(c.img, Math.round(out + (inside - out) * close), Math.round(c.y * H));
    });
  }

  resize();
  return {
    draw, resize,
    setProgress(p) { progress = p; },
    setTheme(next) { theme = next; lightTarget = theme === "light" ? 1 : 0; },
    snapTheme() { light = lightTarget; bucket = ""; },
    setWeeks(next, relight = true) { weeks = next; if (relight) lit = 0; layout(); bucket = ""; },
    finishLights() { lit = 1; },
    hit(clientX, clientY) {
      const box = canvas.getBoundingClientRect(), x = (clientX - box.left) / px, y = (clientY - box.top) / px;
      const b = shown.find((v) => x >= v.x && x < v.x + unit);
      if (!b || y < waterline - b.h - 6 || y > waterline + 2) return null;
      return { ...b, left: box.left + (b.x + b.w / 2) * px, top: box.top + (waterline - b.h) * px };
    },
    visibleWeeks: () => shown,
  };
}
