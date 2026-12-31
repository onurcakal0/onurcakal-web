// Indoors: the workshop, the computer cluster at 42, the ferry cabin at sunrise and a room most visitors never see.
import { css, mix, clamp, smooth, hash, layer, gull } from "./city.js?v=302d4ca11e";
import { board, sky, starsOn, bitmap } from "./scenes.js?v=302d4ca11e";

const GLYPH = {
  0: ["111", "101", "101", "101", "111"],
  1: ["010", "110", "010", "010", "111"],
  2: ["111", "001", "111", "100", "111"],
  3: ["111", "001", "111", "001", "111"],
  4: ["101", "101", "111", "001", "001"],
  5: ["111", "100", "111", "001", "111"],
  6: ["111", "100", "111", "101", "111"],
  7: ["111", "001", "010", "010", "010"],
  8: ["111", "101", "111", "101", "111"],
  9: ["111", "101", "111", "001", "111"],
  ":": ["0", "1", "0", "1", "0"],
};
function digits(g, text, x, y, size = 1) {
  for (const ch of text) {
    GLYPH[ch].forEach((row, j) =>
      [...row].forEach((v, i) => {
        if (v === "1") g.fillRect(x + i * size, y + j * size, size, size);
      }),
    );
    x += (GLYPH[ch][0].length + 1) * size;
  }
}
const box = (g, color, ...r) => {
  g.fillStyle = color;
  g.fillRect(...r);
};

/* ---------- the workshop: a barber's website on the bench ---------- */
export function createWorkshop(canvas) {
  const bench = (H) => H - 15,
    seat = (W) => Math.round(W * (W < 200 ? 0.5 : 0.46));
  let me = true,
    cat = true;
  const catX = (W) => (W > 200 ? Math.round(W * 0.86) : W - 14);
  const scene = board(canvas, {
    still(W, H) {
      const c = layer(W, H),
        g = c.getContext("2d"),
        B = bench(H);
      box(g, "#33252f", 0, 0, W, H);
      for (let x = 0; x < W; x += 13) {
        box(g, "#2a1e28", x, 0, 1, B);
        for (let k = 0; k < 3; k++)
          box(g, "#3b2c37", x + 3 + Math.floor(hash(x, k) * 7), Math.floor(hash(k, x) * B), 1, 4);
      }
      const shelf = (x, y, w) => {
        box(g, "#7a5238", x, y, w, 2);
        box(g, "#543624", x, y + 2, w, 1);
      };
      const M = seat(W);
      // window on the street
      if (W > 200) {
        const x = Math.round(W * 0.05);
        g.drawImage(sky(42, 30, ["#0d1433", "#262a5c", "#5d4070"]), x, 8);
        for (let k = 0; k < 7; k++) {
          const h = 10 + Math.floor(hash(k, 5) * 9);
          box(g, "#191a3d", x + k * 6, 38 - h, 5, h);
        }
        for (let k = 0; k < 9; k++)
          box(g, "#ffbf66", x + 2 + Math.floor(hash(k, 6) * 38), 26 + Math.floor(hash(k, 7) * 10), 1, 1);
        box(g, "#8a5c3e", x - 2, 6, 46, 2);
        box(g, "#8a5c3e", x - 2, 38, 46, 2);
        box(g, "#8a5c3e", x - 2, 6, 2, 33);
        box(g, "#8a5c3e", x + 42, 6, 2, 33);
        box(g, "#8a5c3e", x + 20, 6, 2, 33);
        // tools on their board
        const t = Math.round(W * 0.21);
        box(g, "#5c4433", t, 8, 52, 26);
        for (let y = 10; y < 33; y += 4) for (let k = 2; k < 51; k += 4) box(g, "#4a3527", t + k, y, 1, 1);
        box(g, "#c98f4e", t + 7, 14, 2, 15);
        box(g, "#a9b3bd", t + 3, 11, 10, 4); // hammer
        box(g, "#a9b3bd", t + 18, 12, 4, 14);
        for (let k = 0; k < 7; k++) box(g, "#a9b3bd", t + 22, 12 + k * 2, 1, 1);
        box(g, "#b8574b", t + 17, 26, 6, 4); // saw
        box(g, "#a9b3bd", t + 30, 11, 2, 18);
        box(g, "#a9b3bd", t + 28, 11, 6, 2);
        box(g, "#a9b3bd", t + 28, 13, 1, 2);
        box(g, "#a9b3bd", t + 33, 13, 1, 2); // wrench
        box(g, "#d6bf74", t + 41, 11, 5, 6);
        box(g, "#c98f4e", t + 42, 17, 3, 12); // brush
      }
      // shelves with finished templates
      const s = Math.round(W * (W < 200 ? 0.8 : 0.68)),
        sw = W < 200 ? W - s - 4 : Math.round(W * 0.2);
      [14, 29].forEach((y, r) => {
        shelf(s, y, sw);
        for (let x = s + 2, i = 0; x < s + sw - 7; x += 9, i++)
          if (hash(i, r, 8) > 0.2) {
            const h = 7 + Math.floor(hash(i, r, 9) * 4);
            box(g, ["#5b8ac2", "#c25b6e", "#d6bf74", "#6fa58a", "#8d74c4"][(i + r * 2) % 5], x, y - h, 7, h);
            box(g, "#fff4dc", x + 1, y - h + 2, 5, 1);
            box(g, "#fff4dc", x + 1, y - h + 4, 3, 1);
          }
      });
      // bench
      box(g, "#a8734a", 0, B, W, 2);
      box(g, "#7d5235", 0, B + 2, W, 2);
      box(g, "#4a3024", 0, B + 4, W, H - B);
      for (let x = 10; x < W; x += 46) {
        box(g, "#5d3d2c", x, B + 6, 34, 6);
        box(g, "#d2a56e", x + 15, B + 8, 4, 1);
      }
      // plans, mug and monitor
      box(g, "#dfe6ee", M - 58, B - 1, 20, 1);
      box(g, "#5b8ac2", M - 55, B - 2, 14, 1);
      box(g, "#c25b4e", M + 42, B - 6, 5, 6);
      box(g, "#c25b4e", M + 47, B - 5, 2, 3);
      box(g, "#16121c", M - 33, B - 41, 66, 38);
      box(g, "#0d1524", M - 31, B - 39, 62, 33);
      box(g, "#3a3444", M - 4, B - 4, 8, 3);
      box(g, "#3a3444", M - 11, B - 1, 22, 1);
      return c;
    },
    live(g, W, H, time, tick) {
      const B = bench(H),
        M = seat(W),
        t = (time / 1000) % 11,
        x = M - 31,
        y = B - 39,
        part = (from) => clamp((t - from) / 0.7);
      box(g, "#f3ead9", x, y, 62, 33); // the page builds itself, piece by piece
      box(g, "#1d2a35", x, y, Math.round(62 * part(0.2)), 4);
      if (t > 1) {
        box(g, "#e8a02c", x + 2, y + 1, 7, 2);
        for (let k = 0; k < 4; k++) box(g, "#f3ead9", x + 32 + k * 7, y + 1, 5, 1);
      }
      box(g, "#8f2f35", x, y + 4, 62, Math.round(14 * part(1.2)));
      if (t > 2.2) {
        box(g, "#fff4dc", x + 4, y + 7, Math.round(27 * part(2.2)), 2);
        box(g, "#fff4dc", x + 4, y + 10, Math.round(19 * part(2.6)), 1);
      }
      if (t > 3.6) box(g, "#e8a02c", x + 4, y + 13, 12, 3);
      if (t > 4.2) {
        box(g, "#e0b48f", x + 45, y + 7, 8, 9);
        box(g, "#241b22", x + 44, y + 5, 10, 4);
        box(g, "#241b22", x + 45, y + 14, 8, 2);
      }
      for (let k = 0; k < 3; k++)
        if (t > 5 + k * 0.6) {
          box(g, "#fffaf0", x + 3 + k * 20, y + 20, 16, 11);
          box(g, ["#5b8ac2", "#6fa58a", "#c98f4e"][k], x + 4 + k * 20, y + 21, 14, 5);
          box(g, "#8a8078", x + 4 + k * 20, y + 28, 10, 1);
        }
      const cx = x + 8 + Math.round((Math.sin(time / 900) + 1) * 22),
        cy = y + 6 + Math.round((Math.cos(time / 1300) + 1) * 11);
      box(g, "#16121c", cx, cy, 1, 4);
      box(g, "#16121c", cx + 1, cy + 1, 1, 2);
      box(g, "#16121c", cx + 2, cy + 2, 1, 1);
      // the barber pole waits for its site
      const p = M + (W < 200 ? 40 : 58),
        top = B - 27;
      box(g, "#a9b3bd", p - 1, top - 2, 8, 2);
      box(g, "#a9b3bd", p - 1, B - 3, 8, 3);
      for (let j = 0; j < 22; j++)
        for (let i = 0; i < 6; i++)
          box(
            g,
            ["#d8433f", "#f6f1e6", "#3f6fb5", "#f6f1e6"][Math.floor((i + j + tick * 0.7) / 3) % 4],
            p + i,
            top + j + 1,
            1,
            1,
          );
      // me, from behind, typing
      if (me) {
        const a = tick & 1;
        box(g, "#a81f63", M - 11, B - 11, 22, 15);
        box(g, "#8a1850", M - 11, B - 2, 22, 2);
        box(g, "#a81f63", M - 15, B - 5 + a, 5, 6);
        box(g, "#a81f63", M + 10, B - 5 + (1 - a), 5, 6);
        box(g, "#e0b48f", M - 3, B - 13, 6, 3);
        box(g, "#231a22", M - 6, B - 22, 12, 9);
        box(g, "#231a22", M - 5, B - 23, 10, 1);
        box(g, "#5b8ac2", M - 7, B - 19, 1, 4);
        box(g, "#5b8ac2", M + 6, B - 19, 1, 4);
        box(g, "#5b8ac2", M - 5, B - 24, 10, 1);
      }
      for (let k = 0; k < 3; k++) {
        const s = (time / 1900 + k / 3) % 1;
        g.globalAlpha = 0.5 * (1 - s);
        box(g, "#e9dfe6", Math.round(M + 44 + Math.sin(s * 7 + k)), Math.round(B - 8 - s * 8), 1, 1);
      }
      g.globalAlpha = 1;
      // a lamp that sways over the bench
      const sway = Math.round(Math.sin(time / 1700) * 2),
        lx = M + sway;
      box(g, "#16121c", M, 0, 1, 3);
      box(g, "#d6bf74", lx - 7, 3, 15, 3);
      box(g, "#fff2c2", lx - 4, 6, 9, 1);
      g.globalAlpha = 0.055;
      for (let k = 0; k < H - 7; k++)
        box(g, "#ffd98a", Math.round(lx - 6 - k * 0.8), 7 + k, Math.round(13 + k * 1.6), 1);
      g.globalAlpha = 1;
      if (cat) {
        const k = catX(W);
        box(g, "#e9a35a", k, B - 4, 11, 4);
        box(g, "#e9a35a", k - 3, B - 5, 5, 4);
        box(g, "#e9a35a", k - 3, B - 6, 1, 1);
        box(g, "#e9a35a", k, B - 6, 1, 1);
        box(g, "#c47f3c", k + 4, B - 4, 1, 3);
        box(g, "#c47f3c", k + 7, B - 4, 1, 3);
        if ((tick >> 3) & 1) box(g, "#f2ba7c", k + 2, B - 5, 7, 1);
      }
    },
  });
  return {
    ...scene,
    setMe(v) {
      me = v;
    },
    setCat(v) {
      cat = v;
    },
    catAt: (W, H) => [catX(W) - 4, bench(H) - 7, 16, 8],
    seat,
  };
}

/* ---------- 42 Istanbul, long after midnight ---------- */
export function createCluster(canvas) {
  let seats = [],
    wake = false;
  const desk = (H) => H - 17;
  const scene = board(canvas, {
    still(W, H) {
      const c = layer(W, H),
        g = c.getContext("2d"),
        D = desk(H);
      box(g, "#0e1220", 0, 0, W, H);
      for (let x = 0; x < W; x += 24) box(g, "#141a2c", x, 0, 1, D);
      for (let x = 8; x < W; x += 60) {
        box(g, "#222b45", x, 2, 34, 2);
        box(g, "#5d78a8", x + 2, 4, 30, 1);
      } // ceiling lights, dimmed
      const D2 = D - 17;
      box(g, "#1b2236", 0, D2, W, 2); // the far row
      for (let x = 4, i = 0; x < W; x += 19, i++) {
        box(g, "#232b42", x, D2 - 10, 14, 9);
        box(g, hash(i, 50) > 0.25 ? ["#2d5d74", "#2f6a58", "#4b4a86"][i % 3] : "#121828", x + 1, D2 - 9, 12, 7);
        if (hash(i, 51) > 0.45) {
          box(g, "#0a0d18", x + 5, D2 - 5, 5, 4);
          box(g, "#0a0d18", x + 3, D2 - 1, 9, 5);
        }
      }
      box(g, "#2a3350", 0, D, W, 2);
      box(g, "#1c2338", 0, D + 2, W, 2);
      box(g, "#0b0f1b", 0, D + 4, W, H - D);
      seats = [];
      const pitch = 38,
        n = Math.floor(W / pitch),
        ox = (W - n * pitch) >> 1;
      for (let i = 0; i < n; i++) {
        const x = ox + i * pitch + 5;
        seats.push({ x, i, who: i === Math.floor(n * 0.62) ? "asleep" : hash(i, 52) > 0.24 ? "awake" : "" });
        box(g, "#c7ced8", x, D - 20, 28, 19);
        box(g, "#9aa3b0", x, D - 4, 28, 3);
        box(g, "#0b1220", x + 1, D - 19, 26, 15);
        box(g, "#9aa3b0", x + 11, D - 1, 6, 1);
      }
      return c;
    },
    live(g, W, H, time, tick) {
      const D = desk(H),
        sx = Math.round(W * 0.05);
      g.globalAlpha = 0.1;
      box(g, "#7fe6d0", sx - 5, 6, 46, 20);
      g.globalAlpha = 1;
      box(g, "#0e1220", sx - 2, 8, 40, 16);
      g.fillStyle = wake ? ["#ffd27a", "#f27cb0", "#8fd3ff", "#a6f0b0"][(tick >> 1) & 3] : "#7fe6d0";
      digits(g, "42", sx + 7, 10, 2); // the sign
      const now = new Date();
      g.fillStyle = "#ff6b5e";
      const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      box(g, "#1a0d14", W - sx - 24, 9, 23, 9);
      g.fillStyle = "#ff6b5e";
      digits(g, hhmm, W - sx - 22, 11);
      seats.forEach(({ x, i, who: usual }) => {
        const who = wake ? "awake" : usual;
        const glow = ["#8fd3ff", "#7fe6a8", "#f2c25a", "#c79bff"][i % 4];
        if (who === "awake") {
          // code scrolls
          const shift = Math.floor(time / (420 + hash(i, 53) * 500));
          for (let r = 0; r < 6; r++) {
            const k = r + shift,
              w = 3 + Math.floor(hash(k, i, 54) * 15);
            box(
              g,
              r % 3 ? glow : "#e8eef4",
              x + 3 + Math.floor(hash(k, i, 55) * 3) * 2,
              D - 17 + r * 2,
              w > 18 ? 18 : w,
              1,
            );
          }
          g.globalAlpha = 0.1;
          box(g, glow, x - 3, D - 23, 34, 25);
          g.globalAlpha = 1;
          const nod = hash(i, tick >> 3) > 0.8 ? 1 : 0,
            coat = ["#a81f63", "#3f6fb5", "#6fa58a", "#c98f4e", "#5d5a78"][i % 5];
          box(g, "#1a1f30", x + 5, D - 2, 18, 17);
          box(g, coat, x + 6, D - 5, 16, 9);
          box(g, ["#231a22", "#4a3024", "#1a1526"][i % 3], x + 9, D - 13 + nod, 10, 8);
          if (i % 3 === 0) {
            box(g, "#e8eef4", x + 8, D - 11 + nod, 1, 4);
            box(g, "#e8eef4", x + 19, D - 11 + nod, 1, 4);
            box(g, "#e8eef4", x + 9, D - 14 + nod, 10, 1);
          }
        } else if (who === "asleep") {
          box(g, "#1b3a4c", x + 1, D - 19, 26, 15);
          const bx = x + 2 + (((tick * 0.8) % 19) | 0);
          box(g, "#7fe6d0", bx, D - 13, 4, 3); // screensaver
          const breath = (tick >> 3) & 1;
          box(g, "#1a1f30", x + 5, D - 1, 18, 16);
          box(g, "#c25b4e", x + 4, D - 5 - breath, 20, 7 + breath);
          box(g, "#231a22", x + 1, D - 6, 10, 6);
          box(g, "#e0b48f", x + 2, D - 2, 6, 2);
          for (let k = 0; k < 3; k++) {
            const a = (time / 2600 + k / 3) % 1,
              zx = Math.round(x + 2 - a * 5),
              zy = Math.round(D - 10 - a * 15),
              s = 2 + (a > 0.5);
            g.globalAlpha = 1 - a;
            box(g, "#e8eef4", zx, zy, s + 1, 1);
            box(g, "#e8eef4", zx + 1, zy + 1, 1, s - 1);
            box(g, "#e8eef4", zx, zy + s, s + 1, 1);
          }
          g.globalAlpha = 1;
        } else {
          box(g, "#22314a", x + 9, D - 13, 10, 1);
          box(g, "#22314a", x + 11, D - 11, 6, 1);
          box(g, "#1a1f30", x + 6, D - 4, 16, 18);
          box(g, "#232a40", x + 7, D - 3, 14, 8);
        }
        if (i % 4 === 1) {
          box(g, "#e8eef4", x + 30, D - 4, 3, 4);
          box(g, "#c98f4e", x + 30, D - 3, 3, 1);
        }
      });
    },
  });
  return {
    ...scene,
    setWake(v) {
      wake = v;
    },
    seats: () => seats,
  };
}

/* ---------- the last ferry of the night is the first of the morning ---------- */
const SKIES = [
  ["#0b1430", "#232a5a", "#4d3a6c"],
  ["#2d3168", "#b25a7d", "#ffb168"],
  ["#5a92bd", "#a9cbd3", "#ffe3b6"],
].map((s) => s.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))));
const toHex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
export function createCabin(canvas) {
  let progress = 0,
    me = true,
    cat = true,
    frame = null,
    shore = null,
    air = null,
    airKey = -1;
  const view = (H) => [9, Math.round(H * 0.6)],
    sea = (H) => Math.round(H * 0.41);
  const base = board(canvas, {
    still(W, H) {
      airKey = -1;
      const [y0, y1] = view(H),
        S = sea(H),
        SW = Math.round(W * 1.6) + 120;
      // the Asian shore: Haydarpasa station, cranes and a lighthouse
      shore = layer(SW, 40);
      const s = shore.getContext("2d");
      s.fillStyle = "#000";
      for (let x = 0; x < SW; x++) {
        const h = 6 + 3 * Math.sin((x / SW) * Math.PI * 6) + 2 * Math.sin((x / SW) * Math.PI * 14);
        s.fillRect(x, 40 - h, 1, h);
      }
      for (let x = 0; x < SW; x += 6) {
        const h = 5 + Math.floor(hash(x, 60) * 8);
        s.fillRect(x, 40 - h, 5, h);
      }
      const at = Math.round(SW * 0.3);
      s.fillRect(at, 22, 56, 18);
      s.fillRect(at + 4, 18, 48, 5);
      s.fillRect(at + 9, 15, 38, 4);
      for (let y = 22; y < 37; y += 5) for (let x = at + 9; x < at + 48; x += 4) s.clearRect(x, y, 2, 3);
      [at - 2, at + 50].forEach((x) => {
        s.fillRect(x, 13, 8, 27);
        s.fillRect(x + 1, 9, 6, 4);
        s.fillRect(x + 3, 4, 2, 6);
      });
      [0.62, 0.7, 0.78].forEach((k) => {
        const x = Math.round(SW * k);
        s.fillRect(x, 14, 2, 26);
        s.fillRect(x + 7, 14, 2, 26);
        s.fillRect(x - 9, 13, 24, 2);
        s.fillRect(x + 3, 8, 1, 6);
        s.fillRect(x - 8, 15, 1, 7);
      });
      const l = Math.round(SW * 0.9);
      s.fillRect(l, 20, 5, 20);
      s.fillRect(l - 1, 18, 7, 2);
      s.fillRect(l + 1, 14, 3, 4);
      // cabin wall with holes for the windows
      frame = layer(W, H);
      const g = frame.getContext("2d"),
        n = W < 200 ? 2 : 4,
        gap = 9,
        ww = Math.floor((W - gap * (n + 1)) / n);
      box(g, "#ded5c2", 0, 0, W, H);
      box(g, "#c6bba4", 0, 0, W, 3);
      box(g, "#efe8d8", 0, 3, W, 1);
      box(g, "#8c5a3a", 0, y1 + 5, W, H);
      for (let x = 0; x < W; x += 9) box(g, "#7a4c30", x, y1 + 6, 1, H);
      box(g, "#a87048", 0, y1 + 5, W, 2);
      for (let i = 0; i < n; i++) {
        const x = gap + i * (ww + gap);
        box(g, "#7a4c30", x - 2, y0 - 2, ww + 4, y1 - y0 + 4);
        g.clearRect(x, y0, ww, y1 - y0);
        [
          [x, y0],
          [x + ww - 2, y0],
          [x, y1 - 2],
          [x + ww - 2, y1 - 2],
        ].forEach(([a, b]) => box(g, "#7a4c30", a, b, 2, 2));
        g.fillStyle = "#7a4c30";
        g.fillRect(x + (ww >> 1), y0, 1, y1 - y0);
      }
      if (n > 2) {
        const x = Math.round(W / 2),
          y = y1 + 14;
        for (let j = -7; j <= 7; j++)
          for (let i = -7; i <= 7; i++) {
            const r = Math.hypot(i, j);
            if (r < 7.4 && r > 3.6)
              box(
                g,
                Math.abs(i) < 2 || Math.abs(j) < 2 ? "#fff6e6" : "#d8433f",
                x + Math.round(W * 0.36) + i,
                y + j,
                1,
                1,
              );
          }
      }
      const T = H - 13;
      box(g, "#6a4029", 0, T - 8, W, H);
      box(g, "#94603d", 0, T - 8, W, 2);
      for (let y = T - 3; y < H; y += 4) box(g, "#7d5034", 0, y, W, 2); // bench back
      return layer(W, H);
    },
    live(g, W, H, time, tick) {
      const p = progress,
        [, y1] = view(H),
        S = sea(H),
        step = Math.round(p * 28),
        cols =
          p < 0.5
            ? SKIES[0].map((c, i) => mix(c, SKIES[1][i], p * 2))
            : SKIES[1].map((c, i) => mix(c, SKIES[2][i], p * 2 - 1));
      if (step !== airKey) {
        airKey = step;
        air = sky(W, S, cols.map(toHex));
      }
      const roll = Math.round(Math.sin(time / 1500) * 1.2);
      g.drawImage(air, 0, roll);
      if (roll > 0) g.drawImage(air, 0, 0, W, 1, 0, 0, W, roll);
      if (p < 0.4) {
        g.save();
        starsOn(g, W, S * 0.6, tick, 65);
        g.restore();
      }
      const sx = Math.round(W * 0.64),
        r = Math.round(Math.min(15, H * 0.09)),
        sy = Math.round(S + r - smooth(0.2, 1, p) * (S * 0.62)) + roll; // the sun
      g.fillStyle = css(mix([255, 176, 104], [255, 240, 196], p));
      for (let y = -r; y <= r; y++) {
        const h = Math.floor(Math.sqrt(r * r - y * y));
        if (sy + y < S + roll) g.fillRect(sx - h, sy + y, h * 2 + 1, 1);
      }
      // shore, tinted once per frame through its shape
      const land = layer(shore.width, 40),
        l = land.getContext("2d");
      l.drawImage(shore, 0, 0);
      l.globalCompositeOperation = "source-in";
      l.fillStyle = css(mix(mix(cols[2], cols[0], 0.62), [20, 20, 50], 0.35 * (1 - p)));
      l.fillRect(0, 0, land.width, 40);
      const off = Math.round((time / 1000) * 1.6) % land.width;
      g.drawImage(land, -off, S - 39 + roll);
      g.drawImage(land, land.width - off, S - 39 + roll);
      if (p < 0.7) {
        g.fillStyle = "#ffc266";
        for (let i = 0; i < W / 5; i++)
          if (hash(i, 61) > p * 1.3)
            g.fillRect(
              (((Math.floor(hash(i, 62) * land.width) - off) % land.width) + land.width) % land.width,
              S - 2 - Math.floor(hash(i, 63) * 5) + roll,
              1,
              1,
            );
      }
      const near = mix(cols[2], mix([24, 44, 84], [46, 112, 160], p), 0.68),
        deep = mix(near, [10, 22, 52], 0.55);
      for (let y = S + roll; y < y1 + 1; y++) {
        g.fillStyle = css(mix(near, deep, clamp((y - S) / (y1 - S))));
        g.fillRect(0, y, W, 1);
      }
      for (let i = 0; i < W * 0.45; i++) {
        const d = hash(i, 64),
          y = S + 1 + Math.floor(d * d * (y1 - S)) + roll,
          x = (((hash(i, 65) * W - (time / 1000) * (2 + d * 16)) % W) + W) % W;
        g.globalAlpha = 0.45;
        g.fillStyle = css(mix(cols[2], [255, 255, 255], 0.3));
        g.fillRect(Math.floor(x), y, 1 + Math.floor(d * 5), 1);
      }
      g.globalAlpha = 0.75 * smooth(0.25, 0.7, p);
      g.fillStyle = "#ffe3a6";
      for (let y = S + 1; y < y1; y++) {
        const h = 3 + (y - S) * 0.35;
        for (let k = 0; k < 2; k++)
          if (hash(y, k, tick >> 1) > 0.4)
            g.fillRect(Math.round(sx + (hash(y, k, tick >> 2) - 0.5) * h * 2), y + roll, 3, 1);
      }
      g.globalAlpha = 1;
      // gulls keep up with the ferry, hoping for simit
      g.fillStyle = p > 0.45 ? "#ffffff" : "#cbd5e4";
      const flap = Math.floor(time / 240);
      for (let i = 0; i < (W < 200 ? 3 : 6); i++) {
        const a = time / (2600 + i * 500) + i * 2.1,
          x = Math.round(W * (0.12 + i * 0.16) + Math.cos(a) * 14),
          y = Math.round(S * 0.55 + Math.sin(a * 1.4) * 9 + (i % 2) * 8),
          up = (flap + i) & 1;
        if (i % 2) gull(g, x, y, up);
        else {
          const shape = up
            ? ["w......w..", ".ww..ww...", "..wwwwwwo.", "...www...."]
            : ["..........", "..wwwwwwo.", ".wwwwww...", "ww....ww.."];
          const white = g.fillStyle;
          bitmap(g, shape, x - 4, y - 2, { w: white, o: "#e8a02c" });
          g.fillStyle = white;
        }
      }
      g.drawImage(frame, 0, 0);
      g.globalAlpha = 0.52 * (1 - smooth(0.2, 0.85, p));
      g.globalCompositeOperation = "source-atop";
      const n = W < 200 ? 2 : 4,
        gap = 9,
        ww = Math.floor((W - gap * (n + 1)) / n),
        [y0] = view(H);
      g.fillStyle = "#12102c"; // the cabin is dark until the sun reaches it
      g.fillRect(0, 0, W, y0);
      g.fillRect(0, y1, W, H - y1);
      for (let i = 0; i <= n; i++) g.fillRect(i * (ww + gap), y0, i === n ? W : gap, y1 - y0);
      g.globalCompositeOperation = "source-over";
      g.globalAlpha = 1;
      const T = H - 13;
      if (p > 0.55) {
        g.globalAlpha = 0.24 * smooth(0.55, 1, p);
        g.fillStyle = "#ffd98a";
        for (let i = 0; i < n; i++) {
          const x = gap + i * (ww + gap) - 10;
          for (let k = 0; k < H - y1 - 6; k++) g.fillRect(Math.round(x - k * 0.5), y1 + 6 + k, Math.round(ww * 0.8), 1);
        }
        g.globalAlpha = 1;
      }
      // me and the night's work
      const M = Math.round(W * (W < 200 ? 0.3 : 0.4)),
        nod = (tick >> 4) % 6 === 0 ? 1 : 0;
      if (me) {
        box(g, "#a81f63", M - 13, T - 13, 26, 26);
        box(g, "#8a1850", M - 1, T - 13, 2, 26);
        box(g, "#c43a7e", M - 9, T - 15, 18, 3);
        box(g, "#e0b48f", M - 3, T - 18, 6, 4);
        box(g, "#231a22", M - 7, T - 29 + nod, 14, 12);
        box(g, "#231a22", M - 6, T - 30 + nod, 12, 1);
        box(g, "#e0b48f", M - 8, T - 23 + nod, 1, 3);
        box(g, "#e0b48f", M + 7, T - 23 + nod, 1, 3);
      }
      // table with laptop, tea and simit
      const x = M + 20,
        tw = W < 200 ? W - x - 3 : 66;
      box(g, "#c99462", x, T - 1, tw, 3);
      box(g, "#8c5a3a", x, T + 2, tw, 2);
      box(g, "#5f3b26", x + (tw >> 1) - 2, T + 4, 4, 12);
      box(g, "#aab3bf", x + 3, T - 3, 25, 2);
      box(g, "#7f8996", x + 5, T - 18, 21, 15);
      box(g, "#101a2c", x + 6, T - 17, 19, 13);
      for (let r = 0; r < 5; r++)
        box(
          g,
          ["#7fe6a8", "#8fd3ff", "#f2c25a"][r % 3],
          x + 8 + (r % 2) * 2,
          T - 15 + r * 2,
          4 + Math.floor(hash(r + (tick >> 3), 66) * 9),
          1,
        );
      const q = x + 38;
      box(g, "#fff6e6", q - 5, T - 2, 12, 1);
      box(g, "#d8433f", q - 3, T - 2, 8, 1);
      bitmap(g, ["w....w", "wrrrrw", ".wrrw.", ".wrrw.", "wrrrrw", ".wwww."], q - 2, T - 8, {
        w: "#f3e9dd",
        r: "#b83a35",
      });
      for (let k = 0; k < 4; k++) {
        const a = (time / 1900 + k / 4) % 1;
        g.globalAlpha = 0.6 * (1 - a);
        box(g, "#ffffff", Math.round(q + 1 + Math.sin(a * 6 + k) * 1.5), Math.round(T - 9 - a * 11), 1, 1);
      }
      g.globalAlpha = 1;
      if (tw > 60) {
        const c = x + 55;
        for (let j = -4; j <= 4; j++)
          for (let i = -7; i <= 7; i++) {
            const d = Math.hypot(i / 1.7, j);
            if (d < 4.2 && d > 1.7)
              box(
                g,
                hash(i, j, 67) > 0.72 ? "#f6dfae" : d > 3.2 ? "#8f4f22" : "#b96b2f",
                c + i,
                T - 4 + (j >> 1),
                1,
                1,
              );
          }
      }
      if (cat) {
        const c = W > 200 ? Math.round(W * 0.2) : 7,
          tail = (tick >> 2) % 4 < 2 ? 0 : 1;
        box(g, "#e9a35a", c, T - 13, 9, 13);
        box(g, "#e9a35a", c + 1, T - 20, 8, 8);
        box(g, "#e9a35a", c + 1, T - 22, 2, 2);
        box(g, "#e9a35a", c + 7, T - 22, 2, 2);
        box(g, "#c47f3c", c + 3, T - 20, 1, 3);
        box(g, "#c47f3c", c + 5, T - 20, 1, 3);
        box(g, "#c47f3c", c + 2, T - 9, 5, 1);
        box(g, "#e9a35a", c - 3 - tail, T - 6, 3 + tail, 2);
        box(g, "#e9a35a", c - 4 - tail, T - 9, 2, 4);
      }
    },
  });
  return {
    ...base,
    moves: true,
    setProgress(v) {
      progress = v;
    },
    setMe(v) {
      me = v;
    },
    setCat(v) {
      cat = v;
    },
    catAt: (W, H) => [(W > 200 ? Math.round(W * 0.2) : 7) - 3, H - 36, 14, 24],
  };
}

/* ---------- the lantern room of the Maiden's Tower, for whoever brings back all seven lights ---------- */
export function createLantern(canvas) {
  return board(canvas, {
    still(W, H) {
      const c = sky(W, H, ["#0b1230", "#23306a", "#7a4a80"]),
        g = c.getContext("2d"),
        S = Math.round(H * 0.62),
        F = H - 14;
      starsOn(g, W, S * 0.7, 9, 75);
      for (let x = 0; x < W; x += 5) {
        const h = 5 + Math.floor(hash(x, 76) * 15);
        box(g, "#141a3c", x, S - h, 5, h);
        for (let y = S - h + 1; y < S - 1; y += 2)
          if (hash(x, y, 77) > 0.3)
            box(g, hash(x, y) > 0.5 ? "#ffcf7a" : "#ffb547", x + 1 + Math.floor(hash(y, x) * 3), y, 1, 1);
      }
      box(g, "#16264f", 0, S, W, H - S);
      for (let i = 0; i < W; i++)
        box(
          g,
          "#d99a45",
          Math.floor(hash(i, 78) * W),
          S + 1 + Math.floor(hash(i, 79) ** 2 * (F - S - 8)),
          1 + Math.floor(hash(i, 80) * 4),
          1,
        );
      box(g, "#d8cfbd", 0, 0, W, 6);
      box(g, "#a89c86", 0, 6, W, 2);
      for (let x = 0; x < W; x += 50) {
        box(g, "#d8cfbd", x, 0, 7, F);
        box(g, "#a89c86", x + 7, 8, 1, F - 8);
      }
      box(g, "#cfc4ae", 0, F - 12, W, 12);
      box(g, "#efe8d8", 0, F - 12, W, 2);
      box(g, "#7a4c30", 0, F, W, H);
      for (let x = 0; x < W; x += 14) box(g, "#633c26", x, F, 1, H);
      return c;
    },
    live(g, W, H, time, tick) {
      const F = H - 14,
        x = W >> 1,
        turn = time / 1500;
      g.fillStyle = "#ffe7a8";
      for (let side = -1; side <= 1; side += 2) {
        const reach = Math.cos(turn) * side;
        if (reach <= 0) continue;
        g.globalAlpha = 0.16 * reach;
        for (let k = 0; k < W / 2; k++)
          g.fillRect(x + side * k, Math.round(F - 34 - k * 0.12), 1, Math.round(8 + k * 0.24));
      }
      g.globalAlpha = 1;
      box(g, "#6b7686", x - 9, F - 12, 18, 12);
      box(g, "#8c97a6", x - 11, F - 14, 22, 3);
      box(g, "#3a4250", x - 8, F - 42, 16, 28);
      box(g, tick & 4 ? "#fff6d0" : "#ffe7a8", x - 6, F - 40, 12, 24);
      box(g, "#ffb547", x - 2, F - 33, 4, 11);
      box(g, "#3a4250", x - 10, F - 45, 20, 3);
      box(g, "#3a4250", x - 5, F - 48, 10, 3);
      ["#ffd27a", "#ff7a6b", "#8fd3ff", "#f27cb0", "#a6f0b0", "#c79bff", "#fff2c2"].forEach((c, i) => {
        const a = turn * 0.5 + (i / 7) * Math.PI * 2;
        box(g, c, Math.round(x + Math.cos(a) * 26), Math.round(F - 28 + Math.sin(a) * 9), 2, 2);
      });
      const d = Math.round(W * 0.78);
      box(g, "#8c5a3a", d - 11, F - 11, 24, 2);
      box(g, "#5f3b26", d - 9, F - 9, 2, 9);
      box(g, "#5f3b26", d + 9, F - 9, 2, 9);
      box(g, "#fff6e6", d - 5, F - 13, 11, 2);
      box(g, "#d8433f", d, F - 13, 1, 1); // the letter
    },
  });
}
