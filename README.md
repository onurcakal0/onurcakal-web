# onurcakal.com

My portfolio: a pixel Istanbul drawn from my commit history. Every building is a week and every lit window is a commit.

![The opening scene](assets/og.jpg)

**Live:** [onurcakal.com](https://onurcakal.com) · [English](https://onurcakal.com/en/) · [walk the city](https://onurcakal.com/sehir/)

*Bu depo onurcakal.com'un kaynak kodudur. Metinler Türkçe ve İngilizce, kod ve yorumlar İngilizcedir.*

## Run it

There is nothing to install.

```bash
python3 -m http.server 4173
```

After changing `index.html`, a stylesheet or anything in `js/`, rebuild the generated parts and run the tests (Node 22 or later):

```bash
node scripts/build.mjs
node --test
```

CI runs both and fails if a generated file is out of date.

## How it is put together

| Path | What it does |
|---|---|
| `index.html` | The Turkish page and the source of the English one |
| `js/main.js` | Wires the page together: text, cards, scroll, controls |
| `js/projects.js`, `js/works.js`, `js/en.js` | All content |
| `js/city.js` | The opening skyline |
| `js/scenes.js`, `js/rooms.js`, `js/map.js` | The other scenes, and one draw loop for all of them |
| `js/github.js` | Commit history: a saved snapshot first, then whatever is newer from GitHub |
| `js/town.js`, `js/arcade.js` | The walkable city and its games |
| `js/moments.js` | Small things to try inside project cards |
| `js/night.js`, `js/sound.js`, `js/weather.js` | Found lights, generated sound, live Istanbul weather |
| `scripts/build.mjs` | Writes card text into the HTML, the English page and cache versions |
| `scripts/build-cv.mjs` | Prints the CV PDFs with Chrome |
| `data/` | Commit snapshot and approved visitor notes, both updated by GitHub Actions |

## Decisions

- **No framework and no bundler.** The page is mostly text and canvas, and the browser loads ES modules by itself. Fewer moving parts means it will still run in five years.
- **Pictures are drawn in code.** Scenes are painted at low resolution and scaled up by CSS, so a full-width scene costs a few hundred pixels of drawing. Only scenes on screen are drawn.
- **It works when others don't.** GitHub, the contribution API and the weather service can each fail or hit a limit. The page then shows saved data and says so.
- **No server for visitor notes.** A note is a GitHub issue. Adding the `pencere` label publishes it, and removing the label takes it down. The text is frozen at approval, so later edits change nothing.
- **Motion is optional.** One button stops every animation. It starts from the system setting.

## Known limits

- GitHub allows 60 anonymous requests an hour per address. After that, visitors see the snapshot, which is refreshed every Monday.
- The city and the scenes need JavaScript. Project, service and contact text does not.
- The drawing code is full of hand-placed coordinates. It is easier to change by looking at the picture than by reading the numbers.

## Credits

Weather by [Open-Meteo](https://open-meteo.com/). Contribution counts by [github-contributions-api](https://github.com/grubersjoe/github-contributions-api). Typefaces: Handjet and Instrument Sans.
