# STORY-001: First-screen introduction

Status: done
Platforms: web
Depends on: 

As a recruiter, I want to see who the owner is, the roles they work in and their background on the first screen, so that I can judge fit within seconds.

## Acceptance Criteria

- AC1: At 375 px and 1440 px widths, the first screen shows "Pushpalatha N" as the page's only main heading, the role headline exactly "Full Stack Developer | MERN Stack Developer | Software Engineer", and "Karnataka, India".
- AC2: The hero shows the complete CV summary word for word as recorded in BRD §15.3. The page has no separate About section.
- AC3: An at-a-glance area shows only these facts: Experience 3 years; Last role Full Stack Engineer, Streakify Technologies Pvt Ltd, 2023–2026; Core stack React, Node.js, Express, MongoDB; Education BCA, CGPA 9.4.
- AC4: The page shows no profile photo anywhere, on screen or in print, and the published `site/` folder contains no photo file (owner decision Q10, 2026-12-06; replaces the earlier photo criterion).
- AC5: A screen reader announces the role headline as three roles without reading the separators aloud. At 375 px each role sits on its own line and no line starts with a separator.
- AC6: No text in the hero or the page metadata states or implies current employment or availability: the words "Present", "currently", "open to work", "available" and "hire me" do not appear.

## Evidence

Re-verified on 2026-12-06 after the owner removed the photo (DESIGN.md v0.7, Q10). Run in headless Chrome over the DevTools protocol at 320×640, 375×812, 768×1024 and 1440×900, against a local server for `site/`; the screenshots were also looked at. Artifacts: `evidence/STORY-001/` (`results.json`, `first-screen-*.png`, `full-page-*.png`). Earlier runs with the photo are kept in `evidence/STORY-001/superseded/`.

- AC1: Pass at all four widths. Exactly one `h1` ("Pushpalatha N"), on one line, inside its column. The eyebrow reads "Karnataka, India". Name, headline and eyebrow are within the first screen at 375 and 1440. At 1440 the visible headline reads "Full Stack Developer | MERN Stack Developer | Software Engineer".
- AC2: Pass. The hero summary equals BRD §15.3 exactly (string comparison = true). No About section or heading.
- AC3: Pass. The At-a-glance rows are exactly: "Experience: 3 years", "Last role: Full Stack Engineer, Streakify Technologies Pvt Ltd, 2023–2026", "Core stack: React, Node.js, Express, MongoDB", "Education: BCA, CGPA 9.4".
- AC4: Pass. 0 images on the page on screen and in print media; no `picture`, SVG image or background image. `site/` contains only `index.html` and `styles.css`; a request for `/assets/profile-photo.jpg` returns 404. The file is kept unchanged outside `site/` in `unpublished/profile-photo.jpg`.
- AC5: Pass. In the accessibility tree the headline is the list "Professional roles" with three items and no separator text. At 320 and 375 there are three lines, one role each, with no separators.
- AC6: Pass. None of "present", "currently", "open to work", "available" or "hire me" appears in the body text, title or meta.
- Other checks: no horizontal scrolling at any width. Order on phone and tablet: location › name › roles › summary › At a glance; on desktop the At-a-glance panel is in the right column. Requests: only the page and `styles.css` (plus the browser's automatic `/favicon.ico` on first load, handled in STORY-010).

**Approved by the owner on 2026-12-06** (no profile photo, responsive layout, agreed hero content). Status: done.

## Notes

- Sources: PRD FR1, FR4, FR14 (withdrawn), AC5, AC13, AC17; BRD C1–C4, C9, C17 (withdrawn), BR-R7, BR-R9, BR-R10; DESIGN.md §3, §4, §11.1, Q10.
- This is the first story built, so it also sets up the page foundation (design tokens, layout grid, top-level page structure) that later stories reuse.
- Photo: added on 2026-12-06 (v0.5/v0.6), then removed completely by the owner the same day (DESIGN.md Q10). The hero is the approved v0.3 layout.
- 2026-12-06: hero restyled under the approved v1.0 direction (DESIGN.md §12B, Q15) as part of STORY-004; all STORY-001 checks re-run and passing (`evidence/STORY-004/story001-regression/`).
- 2026-12-06: owner requested a React + Vite + Tailwind rebuild. These criteria are re-verified on the React build in STORY-013.
