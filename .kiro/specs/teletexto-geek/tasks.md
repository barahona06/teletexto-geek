# Implementation Plan — Teletexto Geek

## Scaffold and v0.1

- [x] 1. Create the repository scaffold
  - `.kiro` specs, steering and hooks; MIT LICENSE; bilingual README;
    `.gitignore` that does not ignore `/.kiro`
  - _Requirements: 1.1_

- [x] 2. Build the teletext screen shell
  - 40-column grid, classic palette, header with page number and live
    clock, Fastext bar
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [x] 3. Implement the page router and front page P100
  - Pages 100/101/102/103/104/888 plus a teletext-style not-found notice
  - _Requirements: 2.1, 2.2, 5.4_

- [x] 4. Implement the feed loader with the fallback chain
  - Direct fetch → allorigins relay → bundled sample data labelled as
    demonstration data
  - _Requirements: 3.1, 3.2, 3.3, 3.5, 3.6, 7.1, 7.2_

- [x] 5. Implement section pages and the article reader P103
  - Numbered headlines, article view wrapped to the grid, link to the
    original story
  - _Requirements: 3.4, 4.1, 4.2, 4.3_

- [x] 6. Implement the remote control and keyboard navigation
  - On-screen numpad, page up/down, Fastext buttons, physical digits
    and arrow keys
  - _Requirements: 5.1, 5.2, 5.3_

- [x] 7. Implement the bilingual interface
  - Spanish by default, visible ES/EN selector, choice persisted on the
    device
  - _Requirements: 6.1, 6.2, 6.3_

- [x] 8. Build page 888, the subtitles easter egg
  - _Requirements: 8.1, 8.2_

- [x] 9. Verify v0.1 locally
  - `node --check` on both JS files; walk every page from a static
    server
  - _Requirements: 1.1_

## Polish

- [ ] 10. Add authentic teletext touches
  - Block-graphics mosaic art on P100, reveal/flash attributes, mixed
    double-height headline banner
  - _Requirements: 1.2_

- [ ] 11. Add a page 199 "About / how it was made with Kiro" page
  - Credits, category explanation and the story of the build
  - Superseded: delivered as P105 — see `.kiro/specs/p105-about/`
  - _Requirements: 2.2_

- [ ] 12. Improve the article reader
  - Multi-screen articles with page up/down inside long summaries
  - _Requirements: 4.1_

- [ ] 13. Accessibility and mobile pass
  - Larger remote targets, visible focus, reduced-motion respect
  - _Requirements: 5.1_

## Ship

- [ ] 14. Publish the public GitHub repository
  - Confirm the `/.kiro` directory is committed and visible, MIT
    license detectable in the About section

- [ ] 15. Deploy the working app
  - GitHub Pages (or equivalent static host) and verify the live URL
    end to end

- [ ] 16. Record the demo video (under 3 minutes, YouTube, public)
  - Show the remote, the live feeds, the fallback label and page 888

- [ ] 17. Submit to Kiroween 2026 on Devpost before 4 Dec 2026,
      2:00 PM PT — Resurrection category, with the Kiro usage write-up
