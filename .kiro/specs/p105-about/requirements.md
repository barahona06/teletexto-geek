# Requirements Document — P105 About

## Introduction

Page P105 "About / Acerca de" explains the project from inside the
teletext itself: what Teletexto Geek is, who it is for, how it was built
with Kiro, and how to navigate with the Fastext links and the on-screen
remote. It follows the existing product rules: 40-column grid, classic
eight-colour palette, bilingual ES/EN (Spanish by default).

## Requirement 1 — About page content

**User Story:** As a first-time visitor, I want a page that explains the
service, so that I understand what I am looking at and how to use it.

### Acceptance Criteria

1. WHEN the viewer navigates to page 105 THE SYSTEM SHALL display an About
   page in teletext style with the header line showing `P105`.
2. WHEN page 105 is displayed THE SYSTEM SHALL include a section that
   explains what Teletexto Geek is.
3. WHEN page 105 is displayed THE SYSTEM SHALL include a section that
   explains who the service is for.
4. WHEN page 105 is displayed THE SYSTEM SHALL include a section that
   explains how the project was built with Kiro (specs, steering, hooks).
5. WHEN page 105 is displayed THE SYSTEM SHALL include a section that
   explains how to navigate with the Fastext links and the on-screen
   remote.

## Requirement 2 — Teletext look

**User Story:** As a teletext fan, I want the About page to look like every
other page, so that the illusion holds.

### Acceptance Criteria

1. WHEN page 105 is displayed THE SYSTEM SHALL wrap all text to at most 40
   columns and use only the classic eight-colour palette.
2. WHEN page 105 is displayed THE SYSTEM SHALL use coloured block banners
   for section headings.
3. WHEN page 105 is displayed THE SYSTEM SHALL show the Fastext bar with
   four coloured links.

## Requirement 3 — Bilingual

**User Story:** As a bilingual user, I want the About page in my language.

### Acceptance Criteria

1. WHEN the interface language is Spanish (default) THE SYSTEM SHALL show
   page 105 in Spanish.
2. WHEN the viewer switches to English THE SYSTEM SHALL show page 105 in
   English immediately, without a reload.
3. WHEN page 105 text is defined THE SYSTEM SHALL read it from the i18n
   dictionary and not hard-code it in the renderer.

## Requirement 4 — Discoverability and navigation

**User Story:** As a viewer, I want to find the About page from the front
page and reach it with the remote.

### Acceptance Criteria

1. WHEN page 100 is displayed THE SYSTEM SHALL list `105` with its title in
   the page index, and selecting it SHALL open page 105.
2. WHEN the viewer dials 1, 0, 5 on the remote or keyboard THE SYSTEM SHALL
   open page 105.
3. WHEN the viewer uses the page up/down controls THE SYSTEM SHALL include
   page 105 in the page sequence, in numeric order.
4. WHEN the viewer is on page 105 THE SYSTEM SHALL offer Fastext links
   back to the index and to the news sections.
5. WHEN page 105 is not a known page number in error messages THE SYSTEM
   SHALL list 105 among the valid pages in the "page not found" notice.
