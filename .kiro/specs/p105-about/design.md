# Design Document — P105 About

## Overview

P105 is a static page rendered by a new `renderAbout()` function in
`app.js`, with all copy in the `I18N` dictionary (`es` and `en`). No new
files, dependencies or network access are needed.

## Changes by file

- **app.js**
  - `I18N.<lang>.about`: `{ title, sections: [{ colour, heading, body }] }`
    where `body` is an array of already-short lines or a paragraph string
    wrapped by `wrap40()`.
  - `I18N.<lang>.pages[105]`: index title ("Acerca de" / "About").
  - `KNOWN_PAGES`: add 105 after 104 so page up/down follows numeric
    order (…103, 104, 105, 888).
  - `renderAbout()`: banners (`banner()`) per section + wrapped text.
  - `render()`: route `105` to `renderAbout()`.
  - `renderFrontPage()`: add 105 to the index list.
  - `notFoundBody` strings: mention 105.
  - Header comment: add P105 to the page list.
- **README.md**: add P105 to the pages table.
- **.kiro/steering/structure.md**: add 105 to the page-number list.

## Page layout (40 columns)

Sections, each a coloured banner followed by wrapped text:

1. `bg-blue` — What it is / Qué es
2. `bg-green` — Who it is for / Para quién es
3. `bg-magenta` — Built with Kiro / Hecho con Kiro
4. `bg-red` — How to navigate / Cómo navegar (Fastext + remote)

Banner text is at most 38 characters. Body lines are produced by
`wrap40()` (width 38), so no line exceeds 40 columns. Colour classes come
from the existing palette classes only.

## Fastext on P105

Red 100 Index, green 101 Tecnología, yellow 102 Noticias, blue 104
Deportes — the existing `defaultFastext()`.

## Error handling

No network or state is involved. An unknown page still renders the
existing not-found notice.

## Testing strategy

- `node --check app.js data.js`.
- Programmatic check: load `app.js` in a DOM stub, render P105 in ES and
  EN, and assert no line exceeds 40 characters.
- Manual: dial 105, use page up/down, toggle ES/EN, click P105 on P100.
