---
inclusion: always
---

# Tech stack — Teletexto Geek

- Plain HTML, CSS and vanilla JavaScript. **No build step, no framework,
  no external dependencies, no CDN assets.** The app must run from any
  static file server and from `index.html` opened over HTTP.
- Files: `index.html` (shell + remote), `styles.css` (teletext look),
  `app.js` (router, renderer, feeds, i18n), `data.js` (sample fallback
  data and feed definitions).
- Feeds are RSS/XML parsed in the browser with `DOMParser`. Fetch order:
  direct fetch, then the allorigins relay
  (`https://api.allorigins.win/raw?url=`), then bundled sample data.
- Language choice and nothing else is persisted, in `localStorage`.
- Validate JavaScript with `node --check` before committing.
- The `/.kiro` directory is part of the product: never add it to
  `.gitignore` (Kiroween rules require it visible in the repo root).
