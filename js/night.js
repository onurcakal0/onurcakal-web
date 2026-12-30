// What a visitor has found and seen tonight. Shared by the portfolio and the walkable city, kept only in this browser.
export const LIGHTS = ["shore", "street", "workshop", "roofs", "pier", "cluster", "cabin"];
const KEY = "night";
let state = { lights: [], places: [], cat: 0 };
try {
  state = { ...state, ...JSON.parse(localStorage.getItem(KEY)) };
} catch {
  /* first visit, or no storage */
}
const heard = new Set();
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage is optional */
  }
  heard.forEach((f) => f(state));
};
export const night = () => state;
export const onNight = (f) => {
  heard.add(f);
  f(state);
};
export const hasLight = (id) => state.lights.includes(id);
export const allLit = () => LIGHTS.every(hasLight);
export function findLight(id) {
  if (hasLight(id)) return false;
  state.lights.push(id);
  save();
  return true;
}
export function visit(id) {
  if (state.places.includes(id)) return;
  state.places.push(id);
  save();
}
export function moveCat(n) {
  state.cat = n;
  save();
}
export function forget() {
  state = { lights: [], places: [], cat: 0 };
  save();
}

/** Full moon, give or take a day. */
export const isFullMoon = (now = Date.now()) =>
  Math.abs(((((now / 86400000 - 10962.76) % 29.530588) + 29.530588) % 29.530588) - 14.765) < 1;
/** 00:42 in Istanbul, for five minutes. */
export const isTheHour = (date) => date.getHours() === 0 && date.getMinutes() >= 42 && date.getMinutes() < 47;
