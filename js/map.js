// The neighbourhood seen from above. Each block is one week and each house one commit; the town grows out from the harbour.
import { css, mix, hash, layer, clamp } from "./city.js?v=c8d261d891";

const ROOF = [
    [186, 84, 62],
    [205, 110, 70],
    [150, 66, 60],
    [172, 96, 58],
  ],
  FIELD = [24, 46, 54],
  GROUND = [46, 54, 92],
  ROAD = [74, 82, 122];

export function createMap(canvas, { size = null } = {}) {
  const ctx = canvas.getContext("2d");
  let W = 0,
    H = 0,
    px = 3,
    cell = 20,
    blocks = [],
    weeks = [],
    last = -1,
    ground = null,
    town = null;
  const river = (y) => W * 0.5 + Math.sin((y / H) * 3.4 + 0.5) * W * 0.09,
    half = (y) => Math.max(5, W * 0.035) + Math.sin(y * 0.09) * 1.5;

  function resize() {
    const box = size || canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    px = Math.max(2, Math.round(box.width / 420));
    W = canvas.width = Math.ceil(box.width / px);
    H = canvas.height = Math.ceil(box.height / px);
    plan();
  }
  /** The largest blocks that still leave room for every week beside the water. */
  function plan() {
    const need = weeks.length || 53;
    for (cell = 46; cell > 7; cell--) {
      const cols = Math.floor(W / cell),
        rows = Math.floor(H / cell),
        ox = (W - cols * cell) >> 1,
        oy = (H - rows * cell) >> 1;
      blocks = [];
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const x = ox + c * cell,
            y = oy + r * cell,
            mid = y + cell / 2,
            gap = half(mid) + 5;
          if (x + cell > river(mid) - gap && x < river(mid) + gap) continue;
          blocks.push({
            x,
            y,
            d: Math.hypot((x + cell / 2 - river(H / 2)) * (H / W) * 1.5, mid - H / 2) + hash(r, c) * cell * 0.5,
          });
        }
      if (blocks.length >= need) break;
    }
    blocks.sort((a, b) => a.d - b.d);
    ground = null;
    town = null;
  }

  function paintGround() {
    ground = layer(W, H);
    const g = ground.getContext("2d");
    g.fillStyle = css(FIELD);
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < (W * H) / 26; i++) {
      g.fillStyle = css(mix(FIELD, hash(i, 3) > 0.5 ? [52, 92, 78] : [14, 30, 40], 0.5));
      g.fillRect(Math.floor(hash(i, 1) * W), Math.floor(hash(i, 2) * H), 1, 1);
    }
    for (let i = 0; i < (W * H) / 260; i++) {
      const x = Math.floor(hash(i, 4) * W),
        y = Math.floor(hash(i, 5) * H);
      g.fillStyle = "#1b4a42";
      g.fillRect(x, y, 3, 3);
      g.fillStyle = "#2c6a56";
      g.fillRect(x, y, 2, 2);
    }
    for (let y = 0; y < H; y++) {
      const m = river(y),
        w = half(y);
      g.fillStyle = "#c9b48a55";
      g.fillRect(Math.round(m - w - 2), y, Math.round(w * 2 + 4), 1);
      g.fillStyle = "#17305c";
      g.fillRect(Math.round(m - w), y, Math.round(w * 2), 1);
      g.fillStyle = "#1f3f73";
      g.fillRect(Math.round(m - w * 0.6), y, Math.round(w * 1.2), 1);
    }
  }
  const bridges = () => [Math.round(H * 0.24), Math.round(H * 0.74)];

  function paintTown() {
    town = layer(W, H);
    const g = town.getContext("2d");
    if (last >= 0)
      bridges().forEach((y, k) => {
        if (last < k * 12 + 2) return;
        const m = river(y),
          w = half(y) + 3;
        g.fillStyle = "#8d94ba";
        g.fillRect(Math.round(m - w), y, Math.round(w * 2), 3);
        g.fillStyle = "#565d88";
        g.fillRect(Math.round(m - w), y + 1, Math.round(w * 2), 1);
      });
    weeks.forEach((week, i) => {
      const b = blocks[i];
      if (!b || i > last) return;
      const s = cell - 2;
      g.fillStyle = css(ROAD);
      g.fillRect(b.x - 1, b.y - 1, cell + 1, cell + 1);
      if (!week.count) {
        // a quiet week leaves a park
        g.fillStyle = "#23594c";
        g.fillRect(b.x + 1, b.y + 1, s - 1, s - 1);
        g.fillStyle = "#8a7d63";
        g.fillRect(b.x + (cell >> 1), b.y + 1, 1, s - 1);
        for (let k = 0; k < (s * s) / 26; k++) {
          const x = b.x + 2 + Math.floor(hash(i, k, 6) * (s - 5)),
            y = b.y + 2 + Math.floor(hash(i, k, 7) * (s - 5));
          g.fillStyle = "#123b34";
          g.fillRect(x, y, 3, 3);
          g.fillStyle = "#3b8a68";
          g.fillRect(x, y, 2, 2);
        }
        return;
      }
      g.fillStyle = css(mix(GROUND, [30, 36, 66], hash(i, 8) * 0.6));
      g.fillRect(b.x + 1, b.y + 1, s - 1, s - 1);
      // small plots when a busy week needs them, so that no commit is left out unless the block is truly full
      const room = s - 2,
        pitch = Math.max(2, Math.min(5, Math.floor(Math.sqrt((room * room) / week.count)))),
        per = Math.max(1, Math.floor(room / pitch)),
        n = Math.min(week.count, per * per);
      const plots = Array.from({ length: per * per }, (_, k) => k)
          .sort((p, q) => hash(p, i, 9) - hash(q, i, 9))
          .slice(0, n),
        pad = Math.floor((room - per * pitch) / 2) + 2;
      plots.forEach((k) => {
        const x = b.x + pad + (k % per) * pitch,
          y = b.y + pad + Math.floor(k / per) * pitch,
          w = Math.max(1, pitch - 1),
          roof = ROOF[Math.floor(hash(k, i, 10) * 4)];
        g.fillStyle = css(roof);
        g.fillRect(x, y, w, w);
        if (w > 1) {
          g.fillStyle = css(mix(roof, [255, 220, 170], 0.35));
          g.fillRect(x, y, w, 1);
          g.fillStyle = css(mix(roof, [20, 14, 40], 0.5));
          g.fillRect(x, y + w - 1, w, 1);
        }
        g.fillStyle = "#ffc266";
        g.fillRect(x + (w >> 1), y + (w >> 1), 1, 1);
      });
      g.fillStyle = "#ffe2a6";
      g.fillRect(b.x - 1, b.y - 1, 1, 1);
    });
  }

  function draw(time) {
    if (!W) return;
    if (!ground) paintGround();
    if (!town) paintTown();
    ctx.drawImage(ground, 0, 0);
    ctx.drawImage(town, 0, 0);
    const tick = Math.floor(time / 200);
    ctx.fillStyle = "#6f94c8"; // light on the water
    for (let i = 0; i < H / 3; i++) {
      const y = (hash(i, 20) * H + time / 900) % H,
        w = half(y);
      ctx.globalAlpha = 0.5;
      ctx.fillRect(Math.round(river(y) - w + hash(i, 21, tick >> 3) * (w * 2 - 3)), Math.floor(y), 2, 1);
    }
    ctx.globalAlpha = 1;
    // a ferry sails down the strait
    const fy = (((time / 1000) * 4.5) % (H + 24)) - 12,
      fx = Math.round(river(clamp(fy, 0, H))),
      y = Math.round(fy);
    ctx.fillStyle = "#ffffff55";
    ctx.fillRect(fx - 2, y - 5, 1, 4);
    ctx.fillRect(fx + 2, y - 6, 1, 5);
    ctx.fillStyle = "#e9eef2";
    ctx.fillRect(fx - 1, y - 1, 3, 9);
    ctx.fillRect(fx, y - 2, 1, 11);
    ctx.fillStyle = "#e8a02c";
    ctx.fillRect(fx, y + 3, 1, 2);
    // cars on the streets that exist
    for (let i = 0; i < Math.min(26, last); i++) {
      const b = blocks[Math.floor(hash(i, 30) * Math.min(last + 1, blocks.length))],
        along = hash(i, 31) > 0.5,
        at = ((time / 1000) * (4 + hash(i, 32) * 5) + i * 7) % cell;
      if (!b) continue;
      ctx.fillStyle = i % 3 ? "#fff3d0" : "#ff7a6b";
      ctx.fillRect(
        Math.floor(along ? b.x + at : b.x - 1),
        Math.floor(along ? b.y - 1 : b.y + at),
        along ? 2 : 1,
        along ? 1 : 2,
      );
    }
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = "#060a1c"; // shadows of passing clouds
    for (let i = 0; i < 3; i++) {
      const x = ((hash(i, 40) * W + (time / 1000) * 3) % (W + 80)) - 70,
        cy = hash(i, 41) * H * 0.8;
      for (let k = 0; k < 9; k++)
        ctx.fillRect(
          Math.round(x + Math.abs(k - 4) * 3),
          Math.round(cy + k * 2),
          Math.round(54 - Math.abs(k - 4) * 6),
          2,
        );
    }
    ctx.globalAlpha = 1;
  }

  resize();
  return {
    resize,
    draw,
    showUntil(all, i) {
      const same = weeks.length === all.length;
      weeks = all;
      last = i;
      if (!same || !blocks.length) plan();
      town = null;
    },
    hit(clientX, clientY) {
      const box = canvas.getBoundingClientRect(),
        x = (clientX - box.left) / px,
        y = (clientY - box.top) / px;
      const i = blocks.findIndex((b) => x >= b.x && x < b.x + cell && y >= b.y && y < b.y + cell);
      return i < 0 || i > last || !weeks[i]
        ? null
        : { ...weeks[i], left: box.left + (blocks[i].x + cell / 2) * px, top: box.top + blocks[i].y * px };
    },
  };
}
