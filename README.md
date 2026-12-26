# Inkwell

A self-contained, dependency-free calligraphy practice app. It renders dip-pen letterforms
stroke by stroke on a canvas, tracks practice progress in the browser, and ships a printable
practice-card PDF.

Not to be confused with **Ink & Form** (`inkform.shiner.app`) — a different project.

## Running it

There is no build step and no dependencies. `dist/` is the editable source.

```bash
python3 -m http.server 8080 --directory dist
# open http://localhost:8080
```

## Project map

| File | Role |
|---|---|
| `dist/index.html` | Page shell and layout |
| `dist/app.js` | UI, routing, practice state (persisted to `localStorage`) |
| `dist/pen.js` | Stroke geometry — Bézier knots with pressure for the pointed pen; the broad edge holds a fixed angle |
| `dist/desk.js` | Canvas rendering and stroke animation |
| `dist/style.css` | Styling |
| `dist/practice-cards.pdf` | Printable practice guides |

## Storage

Practice progress is stored client-side under the `inkwell.practice.1` key in `localStorage`.
Nothing is sent anywhere — the app makes no network requests and has no backend.

## Fonts

Bundled under the SIL Open Font License 1.1, with license texts included:

- **DM Sans** — `dist/dmsans.woff2`, © The DM Sans Project Authors ([`dmsans-license.txt`](dist/dmsans-license.txt))
- **Fraunces** — `dist/fraunces.woff2`, © The Fraunces Project Authors ([`fraunces-license.txt`](dist/fraunces-license.txt))
