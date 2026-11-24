# Design Document — Teletexto Geek

## Overview

A single-page static web app with zero build step and zero dependencies.
Four files do everything: `index.html` (shell + remote control), `styles.css`
(teletext look), `app.js` (router, renderer, feed loader, i18n) and
`data.js` (bundled sample data used as the offline fallback).

## Architecture

```
index.html ──► app.js ──► FeedLoader ──► RSS (direct fetch)
   │             │              │
   │             │              └──────► CORS relay (allorigins)
   │             │              └──────► data.js sample data (fallback)
   │             ▼
   │         PageRouter ──► Renderer ──► 40-column teletext grid (DOM)
   │             ▲
   └──── Remote control + keyboard events
```

## Components

- **PageRouter** — holds the current page number; valid pages are
  100 (front page), 101 (Tecnología), 102 (Noticias), 103 (article
  reader), 104 (Deportes) and 888 (easter egg). Unknown numbers render a
  teletext-style "page not found" notice.
- **Renderer** — builds each page as lines inside the grid: header line
  (page number, service name, date and live clock), coloured block
  banners, headline lists with selection numbers, and the Fastext bar
  (red / green / yellow / blue links whose targets depend on the page).
- **FeedLoader** — fetches an RSS URL, parses XML with `DOMParser`, and
  maps items to `{ title, summary, link }`. Results are cached per feed
  for the session.
- **RemoteControl** — on-screen numpad plus physical keyboard support:
  digits accumulate a 3-digit page number, arrow keys move between
  pages, coloured Fastext buttons navigate directly.
- **I18n** — a dictionary for every interface string in Spanish (default)
  and English; the choice persists in `localStorage`. Feed content itself
  is shown as published by each outlet.

## Data flow (RSS → parser → pages)

1. A section page (101/102/104) asks FeedLoader for its feed.
2. FeedLoader tries `fetch(feedUrl)` directly.
3. On network/CORS failure it retries via
   `https://api.allorigins.win/raw?url=<encoded feedUrl>`.
4. On total failure it returns the bundled sample items from `data.js`
   and flags the page with a "demonstration data" label.
5. The Renderer turns items into numbered headline lines; selecting a
   number stores the article and routes to page 103.

## Error handling and CORS

- Every fetch is wrapped so failures degrade to the next route instead of
  breaking the page; the grid is never left blank.
- XML parse errors are treated as fetch failures (next route / fallback).
- The demonstration-data label is shown whenever sample data is on
  screen, so fallback content is never passed off as live news.

## Testing strategy

- **Manual decoder test:** open `index.html` from a static server, walk
  every page with the remote and the keyboard, and check the 40-column
  grid, palette and Fastext targets.
- **Offline test:** block network access and confirm every page renders
  from sample data with the demonstration label.
- **Feed test:** with network access, confirm pages 101/102/104 show
  today's real headlines and page 103 opens an article.
- **Syntax gate:** `node --check app.js` and `node --check data.js` must
  pass (also wired as a PostFileSave hook in `.kiro/hooks/`).
- **Bilingual test:** toggle ES/EN and confirm every interface string
  switches and the choice survives a reload.
