// The strips of city between the sections: a shopping street, night rooftops and the ferry line.
import { css, mix, clamp, hash, layer, gull, drawFerry, BAYER } from "./city.js?v=c8d261d891";

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

export function sky(W, H, stops) {
  const c = layer(W, H),
    g = c.getContext("2d"),
    n = 14,
    cols = stops.map(hex);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const v = Math.min(n, Math.floor((y / H) * (n - 1) + BAYER[(y & 3) * 4 + (x & 3)] / 16)) / n;
      g.fillStyle = css(v < 0.5 ? mix(cols[0], cols[1], v * 2) : mix(cols[1], cols[2], v * 2 - 1));
      g.fillRect(x, y, 1, 1);
    }
  return c;
}
export function starsOn(c, W, H, tick, seed) {
  c.fillStyle = "#fff";
  for (let i = 0; i < W / 5; i++) {
    c.globalAlpha = (0.25 + 0.6 * hash(i, seed)) * (hash(i, tick >> 3) > 0.1 ? 1 : 0.3);
    c.fillRect(Math.floor(hash(i, seed + 1) * W), Math.floor(hash(i, seed + 2) * H), 1, 1);
  }
  c.globalAlpha = 1;
}
export const bitmap = (c, rows, x, y, paint) =>
  rows.forEach((row, j) =>
    [...row].forEach((ch, i) => {
      if (paint[ch]) {
        c.fillStyle = paint[ch];
        c.fillRect(x + i, y + j, 1, 1);
      }
    }),
  );

/** One loop for every strip. Only strips on screen are drawn, at most 25 times a second. */
const scenes = new Map();
let last = 0;
const inView = new IntersectionObserver(
  (list) =>
    list.forEach((e) => {
      const s = scenes.get(e.target);
      if (s) {
        s.on = e.isIntersecting;
        s.dirty = true;
      }
    }),
  { rootMargin: "80px" },
);
export function addScene(canvas, scene) {
  const s = { ...scene, canvas, on: false, dirty: true };
  scenes.set(canvas, s);
  inView.observe(canvas);
  new ResizeObserver(() => {
    s.resize();
    s.dirty = true;
    s.draw(4000);
  }).observe(canvas);
}
export const refreshScenes = () =>
  scenes.forEach((s) => {
    s.dirty = true;
  });
export function drawScenes(now, still) {
  if (now - last < 40) return;
  last = now;
  scenes.forEach((s) => {
    if (s.on && (!still || s.dirty || s.moves)) {
      s.dirty = false;
      s.draw(still ? 4000 : now);
    }
  });
}
/** Low-resolution canvas whose pixels are as large as the city's. */
export function board(canvas, paint) {
  const ctx = canvas.getContext("2d");
  let W = 0,
    H = 0,
    px = 3,
    back = null;
  return {
    paint,
    resize() {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      px = Math.max(3, Math.round(w / 400));
      W = canvas.width = Math.ceil(w / px);
      H = canvas.height = Math.ceil(h / px);
      back = paint.still(W, H);
      canvas.dispatchEvent(new CustomEvent("layout", { detail: { px, W, H } }));
    },
    draw(time) {
      if (!back) return;
      ctx.drawImage(back, 0, 0);
      paint.live(ctx, W, H, time, Math.floor(time / 160));
    },
  };
}

/* ---------- the street: one shop per project ---------- */
const FACADE = ["#3b2b45", "#26384f", "#4a3036", "#27423f", "#45392b", "#33305a", "#3d2a3a"];
const GOODS = {
  hangieasy: ["..kkkk..", ".k....k.", "......k.", "....kk..", "...k....", "........", "...k...."],
  gate: [".kkkkkk.", ".krrbbk.", ".krbbyk.", ".kbyyyk.", ".kkkkkk.", "..k..k..", ".k....k."],
  hangihikaye: ["..k..k..", "...kk...", "kkkkkkkk", "kbbbbbbk", "kbbwbbbk", "kbbbbbbk", "kkkkkkkk"],
  komplike: ["..wwww..", ".wwkkww.", "wwkkkkww", "wkwkkwkw", "wwwwwwww", ".wkwwkw.", "..wwww.."],
  evkiraathanesi: [".w....w.", ".wrrrrw.", ".wrrrrw.", "..wrrw..", ".wrrrrw.", ".wrrrrw.", "wwwwwwww"],
  rich: ["......gg", ".....gg.", "kkkkgg..", "kggggk..", "k.gg.k..", "k....k..", "kkkkkk.."],
};
const GOODS_PAINT = { k: "#231a2b", w: "#fffaf0", r: "#b83a35", b: "#3f7fb5", y: "#e2a12f", g: "#2f8f5f" };

export function createStreet(canvas, shops) {
  let hover = -1,
    cat = true;
  const ground = (H) => H - 15,
    shopTop = (H) => ground(H) - 27;
  const place = (W, i) => {
    const w = Math.floor(W / shops.length);
    return { x: Math.floor((W - w * shops.length) / 2) + i * w, w };
  };
  const paint = {
    still(W, H) {
      const c = sky(W, H, ["#0c1530", "#27305f", "#6a4a78"]),
        g = c.getContext("2d"),
        G = ground(H),
        S = shopTop(H);
      starsOn(g, W, H * 0.4, 9, 5);
      g.fillStyle = "#1a2148"; // the city behind
      for (let x = 0; x < W; x += 7) {
        const h = 10 + Math.floor(hash(x, 3) * 16);
        g.fillRect(x, S - h - 12, 7, h + 40);
      }
      shops.forEach((shop, i) => {
        const { x, w } = place(W, i),
          wall = hex(FACADE[i % FACADE.length]),
          top = Math.max(3, S - 24 - (Math.floor(hash(i, 12) * Math.max(4, S - 30)) % 26));
        const fill = (color, ...box) => {
          g.fillStyle = css(color);
          g.fillRect(...box);
        };
        fill(wall, x, top, w - 1, G - top);
        fill(mix(wall, [255, 235, 210], 0.22), x - 1, top, w + 1, 2);
        fill(mix(wall, [255, 235, 210], 0.12), x, S - 2, w - 1, 1);
        fill(mix(wall, [0, 0, 0], 0.35), x + w - 2, top + 2, 1, G - top - 2);
        const cols = Math.floor((w - 6) / 8),
          gap = Math.floor((w - cols * 8) / 2) + 1;
        for (let y = top + 5; y < S - 8; y += 10)
          for (let k = 0; k < cols; k++) {
            const wx = x + gap + k * 8,
              on = hash(i, y, k) > 0.52;
            fill(mix(wall, [255, 235, 210], 0.2), wx - 1, y - 1, 6, 8);
            fill(on ? [255, 190, 96] : [18, 24, 48], wx, y, 4, 6);
            fill(mix(wall, [0, 0, 0], 0.3), wx + 2, y, 1, 6);
            if (on && hash(i, k, y + 1) > 0.6) fill([196, 110, 70], wx, y, 1, 6); // curtain
            if (hash(k, i, y) > 0.72) {
              fill([90, 60, 48], wx - 1, y + 7, 6, 1);
              fill([76, 140, 92], wx, y + 6, 1, 1);
              fill([214, 92, 110], wx + 2, y + 6, 1, 1);
            } // flower box
          }
        // balcony with an iron rail, on every other house
        if (i % 2 && S - top > 22) {
          fill([20, 16, 30], x + 4, S - 9, w - 9, 1);
          for (let k = x + 4; k < x + w - 5; k += 2) fill([20, 16, 30], k, S - 9, 1, 4);
          fill([20, 16, 30], x + 4, S - 5, w - 9, 1);
        }
        // shop front: sign, awning, window, door
        fill([22, 16, 30], x + 1, S, w - 3, 10);
        const open = !!shop.open,
          glass = open ? [255, 214, 138] : [44, 40, 66],
          bx = x + 2,
          bw = w - 5;
        fill(mix(wall, [0, 0, 0], 0.45), x + 1, S + 10, w - 3, G - S - 10);
        fill(glass, bx + 1, S + 14, bw - 12, G - S - 17);
        fill(mix(glass, [90, 50, 30], open ? 0.35 : 0.2), bx + bw - 9, S + 14, 7, G - S - 14);
        fill([24, 18, 30], bx + bw - 4, G - 6, 1, 1);
        if (!open)
          for (let y = S + 15; y < G - 3; y += 2) fill([62, 58, 88], bx + 1, y, bw - 12, 1); // shutter down: not public yet
        else bitmap(g, GOODS[shop.id] || GOODS.rich, bx + Math.floor((bw - 12) / 2) - 3, G - 11, GOODS_PAINT);
        const tone = hex(shop.color);
        for (let k = 0; k < bw; k++) {
          fill(Math.floor(k / 3) % 2 ? tone : [238, 228, 210], bx + k, S + 10, 1, 3);
          if (Math.floor(k / 3) % 2) fill(tone, bx + k, S + 13, 1, 1);
        }
        // light falling on the pavement
        if (open) {
          g.globalAlpha = 0.2;
          fill([255, 200, 120], bx - 1, G, bw - 8, 4);
          g.globalAlpha = 1;
        }
      });
      g.fillStyle = "#4c4560";
      g.fillRect(0, G, W, 1);
      g.globalAlpha = 0.85;
      g.fillStyle = "#2f2a42";
      g.fillRect(0, G + 1, W, 4);
      g.globalAlpha = 1;
      g.fillStyle = "#1c1930";
      g.fillRect(0, G + 5, W, H - G - 5);
      g.fillStyle = "#6f6a88";
      g.fillRect(0, H - 6, W, 1);
      g.fillRect(0, H - 2, W, 1);
      g.fillStyle = "#2a2640";
      for (let x = 0; x < W; x += 5) g.fillRect(x + ((hash(x, 2) * 3) | 0), G + 7 + ((hash(x, 4) * 5) | 0), 3, 1);
      shops.forEach((_, i) => {
        if (!i) return;
        const x = place(W, i).x - 1;
        g.fillStyle = "#15111f";
        g.fillRect(x, G - 21, 1, 22);
        g.fillRect(x - 2, G - 21, 5, 1);
      });
      return c;
    },
    live(g, W, H, time, tick) {
      const G = ground(H),
        S = shopTop(H);
      shops.forEach((shop, i) => {
        const { x, w } = place(W, i);
        if (i) {
          g.fillStyle = "#ffe2a6";
          g.fillRect(x - 3, G - 20, 2, 2);
          g.fillRect(x + 1, G - 20, 2, 2);
          g.globalAlpha = 0.13;
          g.fillRect(x - 5, G - 22, 9, 6);
          g.fillRect(x - 5, G + 1, 9, 2);
          g.globalAlpha = 1;
        }
        if (hover === i) {
          g.globalAlpha = 0.24;
          g.fillStyle = "#ffdc9a";
          g.fillRect(x + 1, S + 10, w - 3, G - S - 6);
          g.globalAlpha = 1;
        }
        if (shop.id === "evkiraathanesi")
          for (let k = 0; k < 3; k++) {
            const a = (time / 1700 + k / 3) % 1;
            g.globalAlpha = 0.7 * (1 - a);
            g.fillStyle = "#a08a70";
            g.fillRect(Math.round(x + 2 + (w - 17) / 2 + Math.sin(a * 7 + k)), Math.round(G - 12 - a * 5), 1, 1);
            g.globalAlpha = 1;
          }
        if (shop.id === "hangihikaye") {
          g.fillStyle = ["#6fb7e6", "#e67f9f", "#f0c060", "#7fd6a4"][(tick >> 2) & 3];
          g.fillRect(x + 2 + Math.floor((w - 17) / 2) - 2, G - 8, 6, 3);
        }
      });
      // people
      for (let i = 0; i < Math.round(W / 32); i++) {
        const dir = hash(i, 91) > 0.5 ? 1 : -1,
          x =
            Math.floor(
              (((hash(i, 92) * W + dir * (time / 1000) * (3 + hash(i, 93) * 4)) % (W + 10)) + W + 10) % (W + 10),
            ) - 5,
          y = G + 1 + (i % 3),
          step = (tick + i) & 1;
        g.fillStyle = ["#c25b4e", "#5b8ac2", "#d6bf74", "#6fa58a", "#a87bc0"][i % 5];
        g.fillRect(x, y - 5, 2, 3);
        g.fillStyle = "#e0b48f";
        g.fillRect(x, y - 7, 2, 2);
        g.fillStyle = "#1a1526";
        g.fillRect(x + (step ? 0 : 1), y - 2, 1, 2);
        g.fillRect(x + (step ? 1 : 0), y - 2, 1, 1);
        if (i % 4 === 0) g.fillRect(x, y - 8, 2, 1);
      }
      // a cat that owns the street
      if (cat) {
        const cx = Math.floor(W * 0.55);
        g.fillStyle = "#e9a35a";
        g.fillRect(cx, G, 4, 2);
        g.fillRect(cx + 3, G - 2, 2, 2);
        g.fillRect(cx + 3, G - 3, 1, 1);
        g.fillRect(cx - 1, G - 1 - ((tick >> 2) & 1), 1, 2);
      }
      // the red tram
      const span = W + 260,
        tx = Math.floor(((time / 1000) * 22) % span) - 60,
        ty = H - 19;
      g.fillStyle = "#a92b2b";
      g.fillRect(tx, ty + 5, 42, 9);
      g.fillStyle = "#efe3c8";
      g.fillRect(tx, ty + 1, 42, 4);
      g.fillRect(tx, ty + 9, 42, 1);
      g.fillStyle = "#5d1a1d";
      g.fillRect(tx + 1, ty - 1, 40, 2);
      g.fillRect(tx + 1, ty + 14, 40, 1);
      g.fillStyle = "#ffd98a";
      for (let k = 0; k < 6; k++) g.fillRect(tx + 4 + k * 6, ty + 2, 4, 5);
      g.fillStyle = "#2a1c2c";
      for (let k = 0; k < 6; k++) if (hash(k, 7) > 0.4) g.fillRect(tx + 5 + k * 6, ty + 4, 2, 3);
      g.fillStyle = "#15111f";
      [7, 13, 27, 33].forEach((k) => g.fillRect(tx + k, ty + 15, 3, 2));
      g.fillRect(tx + 20, ty - 7, 1, 6);
      g.fillRect(tx + 16, ty - 7, 9, 1);
      g.fillStyle = "#fff6d0";
      g.fillRect(tx + 41, ty + 10, 1, 2);
      g.globalAlpha = 0.16;
      g.fillRect(tx + 42, ty + 9, 14, 5);
      g.globalAlpha = 1;
      g.globalAlpha = 0.5;
      g.fillStyle = "#15111f";
      g.fillRect(0, ty - 8, W, 1);
      g.globalAlpha = 1;
    },
  };
  const scene = board(canvas, paint);
  return {
    ...scene,
    setHover(i) {
      hover = i;
    },
    setCat(v) {
      cat = v;
    },
    catAt: (W, H) => [Math.floor(W * 0.55) - 1, ground(H) - 3, 7, 5],
    place,
    signTop: (H) => shopTop(H),
  };
}

/* ---------- rooftops, the deepest hour ---------- */
export function createRoofs(canvas) {
  let roofs = [],
    cat = true,
    full = false;
  const scene = board(canvas, {
    still(W, H) {
      const c = sky(W, H, ["#0a0d26", "#1b1c4a", "#3a2c62"]),
        g = c.getContext("2d");
      g.fillStyle = "#f3e6c4";
      const mx = Math.round(W * 0.16),
        my = Math.round(H * 0.3);
      for (let y = -7; y <= 7; y++)
        for (let x = -7; x <= 7; x++)
          if (x * x + y * y < 52 && (full || (x - 4) ** 2 + (y + 1) ** 2 > 36)) g.fillRect(mx + x, my + y, 1, 1);
      g.fillStyle = "#1a1a42";
      for (let x = 0; x < W; x += 6) {
        const h = Math.floor(H * 0.32 + hash(x, 15) * H * 0.2);
        g.fillRect(x, H - h, 6, h);
      }
      g.fillStyle = "#c9873f";
      for (let i = 0; i < W / 3; i++)
        g.fillRect(Math.floor(hash(i, 16) * W), H - Math.floor(hash(i, 17) * H * 0.34), 1, 1);
      // Galata Tower, close up
      const tx = Math.round(W * 0.68),
        tw = 18,
        tt = Math.round(H * 0.3);
      g.fillStyle = "#4a3f66";
      g.fillRect(tx - tw / 2, tt, tw, H);
      g.fillStyle = "#5e5180";
      g.fillRect(tx - tw / 2, tt, 5, H);
      g.fillStyle = "#7a6a98";
      g.fillRect(tx - tw / 2 - 2, tt + 6, tw + 4, 2);
      g.fillStyle = "#2c2550";
      for (let i = 0; i < tt - 3; i++) {
        const half = Math.round((tw / 2 + 1) * (1 - i / (tt - 3)));
        g.fillRect(tx - half, tt - i, half * 2, 1);
      }
      g.fillStyle = "#ffbf66";
      for (let k = 0; k < 4; k++) {
        g.fillRect(tx - 7 + k * 4, tt + 2, 2, 3);
        g.fillRect(tx - 7 + k * 4, tt + 11, 2, 4);
      }
      roofs = [];
      for (let x = -6, i = 0; x < W; i++) {
        const w = 26 + Math.floor(hash(i, 18) * 22),
          h = 9 + Math.floor(hash(i, 19) * H * 0.2);
        roofs.push({ x, w, y: H - h, i });
        x += w;
      }
      roofs.forEach(({ x, w, y, i }) => {
        g.fillStyle = i % 2 ? "#5a2f3e" : "#6b3a3f";
        for (let k = 0; k < 5; k++) g.fillRect(x + k, y - 5 + (4 - k) + 0, w - k * 2, 1);
        for (let k = 0; k < 5; k++) g.fillRect(x + 4 - k, y - 4 + k, w - 8 + k * 2, 1);
        g.fillStyle = i % 2 ? "#74404c" : "#874c4c";
        for (let k = x + 3; k < x + w - 3; k += 3) g.fillRect(k, y - 3, 1, 3);
        g.fillStyle = "#221c40";
        g.fillRect(x + 1, y + 1, w - 2, H);
        for (let k = x + 5; k < x + w - 6; k += 8)
          for (let q = y + 4; q < H; q += 9) {
            g.fillStyle = hash(k, q) > 0.66 ? "#ffbf66" : "#171233";
            g.fillRect(k, q, 3, 5);
          }
        if (hash(i, 20) > 0.5) {
          g.fillStyle = "#3b2a45";
          g.fillRect(x + w - 11, y - 11, 4, 8);
          g.fillRect(x + w - 12, y - 12, 6, 1);
        } else {
          g.fillStyle = "#8c86ac";
          g.fillRect(x + 9, y - 13, 1, 9);
          g.fillRect(x + 6, y - 12, 7, 1);
          g.fillRect(x + 7, y - 10, 5, 1);
        }
      });
      return c;
    },
    live(g, W, H, time, tick) {
      starsOn(g, W, H * 0.45, tick, 25);
      roofs.forEach((r, i) => {
        if (hash(r.i, 20) > 0.5) {
          g.fillStyle = "#8f8bb5";
          for (let k = 0; k < 4; k++) {
            const a = (time / 2600 + k / 4 + r.i * 0.3) % 1;
            g.globalAlpha = 0.4 * (1 - a);
            g.fillRect(
              Math.round(r.x + r.w - 9 + Math.sin(a * 5) * 2 + a * 5),
              Math.round(r.y - 13 - a * 12),
              2,
              1 + (a > 0.5),
            );
          }
          g.globalAlpha = 1;
        }
        const next = roofs[i + 1];
        if (next && i % 3 === 0) {
          // washing line
          const a = r.x + r.w - 6,
            b = next.x + 14,
            y0 = r.y - 8,
            y1 = next.y - 8;
          for (let x = a; x < b; x++) {
            const t = (x - a) / (b - a),
              y = Math.round(y0 + (y1 - y0) * t + Math.sin(Math.PI * t) * 2);
            g.fillStyle = "#a7a3c8";
            g.fillRect(x, y, 1, 1);
            if ((x - a) % 5 < 3 && x < b - 2) {
              g.fillStyle = ["#d8d3ea", "#c25b6e", "#5b8ac2", "#d6bf74"][Math.floor((x - a) / 5) % 4];
              g.fillRect(x, y + 1, 1, 4 + (((tick + x) >> 2) & 1));
            }
          }
        }
      });
      // one cat walks the ridge, one watches
      const walk = roofs[Math.min(roofs.length - 1, 1)];
      if (walk) {
        const t = Math.abs(((time / 9000) % 2) - 1),
          x = Math.round(walk.x + 6 + t * (walk.w - 17)),
          y = walk.y - 5,
          f = (time / 9000) % 2 > 1 ? 1 : 0;
        g.fillStyle = "#0d0a1c";
        g.fillRect(x, y - 3, 6, 2);
        g.fillRect(f ? x + 5 : x - 1, y - 5, 2, 3);
        g.fillRect(x + (tick & 1), y - 1, 1, 1);
        g.fillRect(x + 4 + (tick & 1), y - 1, 1, 1);
        g.fillRect(f ? x - 1 : x + 6, y - 5, 1, 3);
      }
      const sit = roofs[roofs.length >> 1];
      if (full)
        roofs.forEach((r, i) => {
          if (i % 2) return;
          const x = r.x + 8 + Math.floor(hash(i, 88) * (r.w - 18)),
            y = r.y - 5,
            up = hash(i, tick >> 4) > 0.6 ? 1 : 0;
          g.fillStyle = ["#0d0a1c", "#b9b2c8", "#5a4a3c"][i % 3];
          g.fillRect(x, y - 4, 3, 4);
          g.fillRect(x, y - 6 - up, 3, 2 + up);
          g.fillRect(x, y - 7 - up, 1, 1);
          g.fillRect(x + 2, y - 7 - up, 1, 1);
          g.fillRect(x + 3, y - 2, 1, 2);
        });
      if (sit && cat) {
        const x = sit.x + 5 + (sit.w >> 1),
          y = sit.y - 5;
        g.fillStyle = "#e9a35a";
        g.fillRect(x, y - 4, 3, 4);
        g.fillRect(x, y - 6, 3, 2);
        g.fillRect(x, y - 7, 1, 1);
        g.fillRect(x + 2, y - 7, 1, 1);
        g.fillRect(x + 3, y - 1 - ((tick >> 2) & 1), 2, 1);
        if ((tick >> 4) % 5) {
          g.fillStyle = "#1a1526";
          g.fillRect(x, y - 5, 1, 1);
          g.fillRect(x + 2, y - 5, 1, 1);
        }
      }
    },
  });
  const sitter = () => roofs[roofs.length >> 1];
  return {
    ...scene,
    roofs: () => roofs,
    setCat(v) {
      cat = v;
    },
    setFullMoon(v) {
      full = v;
    },
    catAt: () => {
      const s = sitter();
      return s ? [s.x + 4 + (s.w >> 1), s.y - 12, 7, 8] : null;
    },
  };
}

/* ---------- the ferry line: five piers, five steps ---------- */
export function createFerryLine(canvas, stops) {
  let at = 0,
    x = null,
    auto = false;
  const spot = (W, i) => Math.round(W * ((i + 0.5) / stops));
  return {
    ...board(canvas, {
      still(W, H) {
        const c = sky(W, H, ["#1a1540", "#5b3568", "#d0705f"]),
          g = c.getContext("2d"),
          L = Math.round(H * 0.52);
        starsOn(g, W, H * 0.25, 9, 35);
        g.fillStyle = "#3a2556";
        for (let k = 0; k < W; k++) {
          const h = 7 + 4 * Math.sin(k * 0.05) + 3 * Math.sin(k * 0.13 + 2);
          g.fillRect(k, L - h, 1, h);
        }
        g.fillStyle = "#2c1c46";
        for (let k = 0; k < W; k += 5) {
          const h = 3 + Math.floor(hash(k, 36) * 7);
          g.fillRect(k, L - h, 4, h);
          if (hash(k, 37) > 0.5) {
            g.fillStyle = "#ffbf66";
            g.fillRect(k + 1, L - h + 2, 1, 1);
            g.fillStyle = "#2c1c46";
          }
        }
        for (let y = L; y < H; y++) {
          g.fillStyle = css(mix([122, 70, 104], [30, 22, 66], (y - L) / (H - L)));
          g.fillRect(0, y, W, 1);
        }
        for (let i = 0; i < stops; i++) {
          const p = spot(W, i),
            y = L + 3;
          g.fillStyle = "#4b3040";
          g.fillRect(p - 9, y, 18, 2);
          g.fillRect(p - 8, y + 2, 1, 3);
          g.fillRect(p + 7, y + 2, 1, 3);
          g.fillStyle = "#d9cbb4";
          g.fillRect(p - 6, y - 7, 12, 7);
          g.fillStyle = "#963f42";
          g.fillRect(p - 8, y - 9, 16, 2);
          g.fillRect(p - 6, y - 10, 12, 1);
          g.fillStyle = "#35304f";
          g.fillRect(p - 1, y - 4, 3, 4);
        }
        return c;
      },
      live(g, W, H, time, tick) {
        const L = Math.round(H * 0.52),
          goal = auto ? Math.floor(time / 3200) % stops : at,
          to = spot(W, goal) - 9;
        x = x === null || Math.abs(to - x) > W * 0.7 ? to : x + clamp(to - x, -1.3, 1.3);
        for (let i = 0; i < W / 9; i++) {
          g.globalAlpha = 0.35;
          g.fillStyle = "#e8a08a";
          g.fillRect(
            Math.floor((hash(i, 38) * W + tick * 0.3) % W),
            L + 5 + Math.floor(hash(i, 39) * (H - L - 6)),
            3,
            1,
          );
        }
        g.globalAlpha = 1;
        for (let i = 0; i < stops; i++) {
          const p = spot(W, i),
            on = i <= goal;
          g.fillStyle = on ? "#ffcf7a" : "#4d4468";
          g.fillRect(p - 4, L - 2, 2, 2);
          g.fillRect(p + 3, L - 2, 2, 2);
          if (i === goal) {
            g.fillStyle = "#ffb547";
            const y = L - 14 - ((tick >> 2) & 1);
            g.fillRect(p - 2, y, 5, 1);
            g.fillRect(p - 1, y + 1, 3, 1);
            g.fillRect(p, y + 2, 1, 1);
          }
        }
        const fx = Math.round(x),
          fy = L + Math.round((H - L) * 0.42);
        g.fillStyle = "#b99ab8";
        for (let i = 0; i < 5; i++) {
          const a = (time / 2200 + i / 5) % 1;
          g.globalAlpha = 0.5 * (1 - a);
          g.fillRect(Math.round(fx + 8 - a * 10), Math.round(fy - 1 - a * 8), 2, 1);
        }
        g.globalAlpha = 1;
        drawFerry(g, fx, fy, "#e6dce4");
        if (Math.abs(to - x) > 1) {
          g.fillStyle = "#ffffff88";
          for (let i = 0; i < 7; i++)
            if (hash(i, tick) > 0.4) g.fillRect(to > x ? fx - 2 - i * 2 : fx + 18 + i * 2, fy + 9, 2, 1);
        }
        g.fillStyle = "#eadfea";
        for (let i = 0; i < 3; i++) {
          const a = time / (2600 + i * 400) + i * 2;
          gull(
            g,
            Math.round(fx + 9 + Math.cos(a) * 18),
            Math.round(fy - 9 + Math.sin(a) * 5 - i * 2),
            ((tick >> 1) + i) & 1,
          );
        }
      },
    }),
    moves: true,
    setStop(i) {
      at = i;
    },
    setAuto(v) {
      auto = v;
    },
  };
}

/** A ferry horn: two low notes. Plays only after a click or a command. */
let audio = null;
export function playHorn() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  audio ||= new Ctx();
  audio.resume();
  const now = audio.currentTime,
    out = audio.createGain(),
    soft = audio.createBiquadFilter();
  soft.type = "lowpass";
  soft.frequency.value = 520;
  out.gain.setValueAtTime(0, now);
  out.gain.linearRampToValueAtTime(0.16, now + 0.12);
  out.gain.setValueAtTime(0.16, now + 1.1);
  out.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);
  soft.connect(out).connect(audio.destination);
  [138.6, 174.6].forEach((f) => {
    const o = audio.createOscillator();
    o.type = "sawtooth";
    o.frequency.value = f;
    o.connect(soft);
    o.start(now);
    o.stop(now + 1.75);
  });
}
