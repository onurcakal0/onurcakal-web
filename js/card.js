// The picture a visitor takes home: where they went tonight and which lights they found.
import { createCabin } from "./rooms.js?v=302d4ca11e";
import { LIGHTS, night } from "./night.js?v=302d4ca11e";

const NAMES = {
  street: ["Çarşı", "the street"],
  workshop: ["Atölye", "the workshop"],
  cluster: ["42 salonu", "the 42 cluster"],
  roofs: ["Çatılar", "the rooftops"],
  cabin: ["Sabah vapuru", "the morning ferry"],
  tower: ["Kız Kulesi", "the Maiden's Tower"],
};
export async function saveCard(t, lang) {
  const w = 1200,
    h = 675,
    c = document.createElement("canvas"),
    g = c.getContext("2d"),
    room = createCabin(document.createElement("canvas")),
    low = document.createElement("canvas");
  const { places, lights } = night(),
    seen = Object.keys(NAMES)
      .filter((p) => places.includes(p))
      .map((p) => t(...NAMES[p]));
  low.width = 300;
  low.height = 105;
  room.setProgress(1);
  room.paint.still(300, 105);
  room.paint.live(low.getContext("2d"), 300, 105, 4000, 25);
  c.width = w;
  c.height = h;
  g.fillStyle = "#0a1420";
  g.fillRect(0, 0, w, h);
  g.imageSmoothingEnabled = false;
  g.drawImage(low, 0, h - 420, 1200, 420);
  await document.fonts.load('600 80px "Handjet"').catch(() => {});
  g.fillStyle = "#fff";
  g.textBaseline = "top";
  g.font = '600 82px "Handjet", monospace';
  g.fillText(t("Bu gece İstanbul'daydım", "I was in Istanbul tonight"), 48, 26, 1100);
  g.font = '500 26px "Instrument Sans", sans-serif';
  g.fillText(
    seen.length
      ? new Intl.ListFormat(lang, { type: "conjunction" }).format(seen)
      : t("Boğaz kıyısı", "The Bosphorus shore"),
    50,
    124,
    1100,
  );
  LIGHTS.forEach((id, i) => {
    g.fillStyle = lights.includes(id) ? "#ffb547" : "#2b4259";
    g.fillRect(50 + i * 34, 180, 22, 22);
  });
  g.fillStyle = "#c9d7df";
  g.fillText(t(`${lights.length} / 7 ışık`, `${lights.length} / 7 lights`), 300, 177);
  g.textAlign = "right";
  g.fillText(
    `${new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", year: "numeric" }).format(new Date())}, onurcakal.com`,
    w - 48,
    177,
  );
  c.toBlob((b) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = t("istanbul-gecem.png", "my-istanbul-night.png");
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }, "image/png");
}
