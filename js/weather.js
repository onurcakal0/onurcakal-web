// Rain, snow or fog over Istanbul right now, from Open-Meteo. Asked at most once every 30 minutes.
const URL_NOW = "https://api.open-meteo.com/v1/forecast?latitude=41.01&longitude=28.98&current=weather_code",
  KEY = "istanbul-sky",
  KEEP = 30 * 60 * 1000;

/** Returns "rain", "snow", "fog" or "" (dry, or no answer). */
export async function istanbulSky() {
  try {
    const hit = JSON.parse(localStorage.getItem(KEY));
    if (hit && Date.now() - hit.at < KEEP) return hit.sky;
  } catch {
    /* storage is optional */
  }
  try {
    const res = await fetch(URL_NOW, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return "";
    const code = (await res.json()).current.weather_code,
      sky =
        (code >= 71 && code <= 77) || code === 85 || code === 86
          ? "snow"
          : code >= 51
            ? "rain"
            : code === 45 || code === 48
              ? "fog"
              : "";
    try {
      localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), sky }));
    } catch {
      /* storage is optional */
    }
    return sky;
  } catch {
    return "";
  }
}
