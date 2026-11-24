---
inclusion: fileMatch
fileMatchPattern: "{index.html,styles.css,app.js}"
---

# UI rules — authentic teletext look

- The screen is a **40-column monospaced grid** on a pure black
  background. Content lines must not exceed 40 characters of layout
  width; wrap text, never shrink the grid.
- Use **only** the classic teletext palette: black `#000000`, red
  `#ff0000`, green `#00ff00`, yellow `#ffff00`, blue `#0000ff`, magenta
  `#ff00ff`, cyan `#00ffff`, white `#ffffff`. No gradients, no shadows,
  no rounded corners on the screen itself.
- Every page starts with the header line: page number (`P100`), service
  name, date and a live clock, in the classic layout.
- Coloured block banners (full-width background colour bands) are the
  teletext way to make headings — prefer them over font-size changes.
- The Fastext bar sits at the bottom of every page with four links in
  red, green, yellow and blue, each labelled with its target page.
- Blinking (the teletext "flash" attribute) is allowed sparingly, only
  for the demonstration-data label and breaking-news markers.
