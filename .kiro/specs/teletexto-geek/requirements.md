# Requirements Document — Teletexto Geek

## Introduction

Teletexto Geek resurrects broadcast teletext — the television information
service that died with analogue TV — as a static, dependency-free web app.
It renders live news from the RSS feeds of Tecnología Geek and EnMinutos in
the authentic teletext format: a 40-column grid, the classic eight-colour
palette, page numbers, a Fastext coloured-link bar and a remote control.

## Requirement 1 — Teletext rendering grid

**User Story:** As a nostalgic viewer, I want the screen to look and behave
like a real teletext decoder, so that the resurrection feels authentic.

### Acceptance Criteria

1. WHEN any page is displayed THE SYSTEM SHALL render its content inside a
   40-column monospaced grid on a black background.
2. WHEN any page is displayed THE SYSTEM SHALL use only the classic
   teletext palette: black, red, green, yellow, blue, magenta, cyan and
   white.
3. WHEN any page is displayed THE SYSTEM SHALL show a header line with the
   current page number (e.g. `P100`), the service name and a live clock.
4. WHEN the clock is shown THE SYSTEM SHALL update it at least once per
   second without reloading the page.

## Requirement 2 — Front page P100

**User Story:** As a viewer, I want a front page that works like the old
page 100, so that I can discover every section at a glance.

### Acceptance Criteria

1. WHEN the app starts THE SYSTEM SHALL display page 100 by default.
2. WHEN page 100 is displayed THE SYSTEM SHALL list every available page
   with its number and title.
3. WHEN page 100 is displayed THE SYSTEM SHALL show the day's top headline
   taken from the live feeds when they are available.

## Requirement 3 — News sections from live RSS feeds

**User Story:** As a reader, I want each section page to carry today's real
headlines, so that the teletext is alive and not a museum piece.

### Acceptance Criteria

1. WHEN page 101 is displayed THE SYSTEM SHALL load headlines from the
   Tecnología Geek RSS feed (https://tecnologiageek.com/feed/).
2. WHEN page 102 is displayed THE SYSTEM SHALL load headlines from the
   EnMinutos RSS feed (https://enminutos.net/feed/).
3. WHEN page 104 is displayed THE SYSTEM SHALL load headlines from the
   EnMinutos sports feed (https://enminutos.net/category/deportes/feed/).
4. WHEN a section page is displayed THE SYSTEM SHALL number each headline
   so the viewer can open it with the remote control.
5. WHEN a feed cannot be fetched directly because of CORS THE SYSTEM SHALL
   retry through the relay https://api.allorigins.win/raw?url=.
6. WHEN a feed cannot be fetched by any route THE SYSTEM SHALL fall back
   to bundled sample data and label it clearly as demonstration data.

## Requirement 4 — Article reader P103

**User Story:** As a reader, I want to open a headline and read it in
teletext form, so that I never leave the retro experience.

### Acceptance Criteria

1. WHEN the viewer selects a numbered headline THE SYSTEM SHALL display
   page 103 with the article title and summary wrapped to the 40-column
   grid.
2. WHEN page 103 is displayed THE SYSTEM SHALL offer a link to read the
   full article on the original website.
3. WHEN page 103 is displayed THE SYSTEM SHALL provide a Fastext link back
   to the section the article came from.

## Requirement 5 — Remote control and keyboard navigation

**User Story:** As a viewer, I want to drive the teletext with an on-screen
remote, just like on TV, so that navigation feels like the original.

### Acceptance Criteria

1. WHEN the viewer types three digits on the remote or the physical
   keyboard THE SYSTEM SHALL navigate to that page number.
2. WHEN the viewer presses the channel/page up or down controls THE SYSTEM
   SHALL move to the next or previous available page.
3. WHEN the viewer presses a Fastext coloured button THE SYSTEM SHALL
   navigate to the page assigned to that colour on the current page.
4. WHEN an unknown page number is entered THE SYSTEM SHALL show a
   "page not found" notice in teletext style and stay usable.

## Requirement 6 — Bilingual interface

**User Story:** As a bilingual user, I want the interface in Spanish by
default with a visible English option, so that I can read it my way.

### Acceptance Criteria

1. WHEN the app starts for the first time THE SYSTEM SHALL present the
   interface in Spanish.
2. WHEN the viewer uses the language selector THE SYSTEM SHALL switch all
   interface text between Spanish and English immediately.
3. WHEN the viewer returns later THE SYSTEM SHALL remember the chosen
   language on the device.

## Requirement 7 — Offline and failure resilience

**User Story:** As a viewer on a bad connection, I want the teletext to
keep working with whatever it has, so that the screen never goes blank.

### Acceptance Criteria

1. WHEN the network is unavailable THE SYSTEM SHALL render every page from
   the bundled sample data and label it as demonstration data.
2. WHEN a feed loads successfully THE SYSTEM SHALL replace the sample data
   for that section without a page reload.

## Requirement 8 — Page 888 easter egg

**User Story:** As a teletext veteran, I want page 888 — the old subtitles
page — to hide a surprise, so that the homage is complete.

### Acceptance Criteria

1. WHEN the viewer navigates to page 888 THE SYSTEM SHALL display the
   subtitles easter-egg page in teletext style.
2. WHEN page 888 is displayed THE SYSTEM SHALL explain, in character, what
   page 888 was used for on broadcast teletext.
