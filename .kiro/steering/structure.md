---
inclusion: always
---

# Project structure — Teletexto Geek

```
teletexto-geek/
├── index.html          # screen shell + on-screen remote control
├── styles.css          # teletext grid, palette, remote styling
├── app.js              # router, renderer, feed loader, i18n
├── data.js             # feed definitions + bundled sample data
├── README.md           # bilingual project readme
├── LICENSE             # MIT
└── .kiro/
    ├── specs/teletexto-geek/   # requirements.md, design.md, tasks.md
    ├── steering/               # product, tech, structure, ui-teletext
    └── hooks/                  # teletext-checks.json (v1 hook format)
```

Conventions:

- Page numbers are part of the product language: 100 front page, 101
  Tecnología, 102 Noticias, 103 article reader, 104 Deportes, 105 About, 888
  easter egg. New sections take the next free number in their hundred block.
- Interface strings live in the i18n dictionary in `app.js`; never
  hard-code user-facing text in the renderer.
- Keep every file self-contained and commented in English; user-facing
  copy is bilingual through the dictionary.
