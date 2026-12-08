# STORY-004: Browse selected projects

Status: done
Platforms: web
Depends on: STORY-001

As a hiring manager, I want to browse the owner's projects with their period, achievements and technologies, so that I can see real examples of their work.

## Acceptance Criteria

- AC1: A "Selected Projects" section sits directly after the hero and before Experience. It has the v0.8 section header: the index rule "02 · Selected projects", the `h2` "Selected Projects" and the meta line "6 projects · 2023–2026".
- AC2: There is one project card per project the owner has not omitted, in CV order, all visible at once with no tabs or carousel: 1 column at 375 px, 2 columns at 768 px and 1440 px, and no horizontal scroll at 320 px.
- AC3: Each card's title is the CV project name exactly as in BRD §15.1 ("Name shown"), and its period matches the "Period shown" column. Before any public release, every name flagged in BRD §15.1 has the owner's confirmation (release gate; not part of this local build's pass).
- AC4: Under the title, each card shows its one-line description from BRD §15.1, then every CV point for that project as a bullet, word for word as in BRD §15.3. Figures (for example "~35%") are highlighted without changing any wording, and screen readers hear "~" as "approximately".
- AC5: Technology labels match the label column in BRD §15.1 exactly. P4 shows no label row, and "MERN" is never expanded.
- AC6: Each card's preview area follows DESIGN.md §12D: a large navy panel with a perspective grid, its own abstract 3D composition in the single accent colour, the number and the period. The composition and number are hidden from screen readers and from print. There are no images unless the owner supplies a screenshot, and no link or link icon unless the owner supplies the URL.
- AC7: Motion and contrast follow DESIGN.md §12D. On hover with a fine pointer the card tilts by at most 4°, its composition lifts, and an accent edge and glow appear; under `prefers-reduced-motion: reduce`, with a keyboard or on touch, only the edge changes. The section header and cards reveal on scroll once; with JavaScript off or reduced motion on, everything is visible immediately. All text meets WCAG AA (at least 4.5:1). STORY-001's checks still pass afterwards.

## Evidence

Verified on 2026-12-06 (v1.0 "Midnight gradient" build) in headless Chrome over the DevTools protocol at 320×640, 375×812, 768×1024 and 1440×900, against a local server for `site/`; the screenshots were also looked at. Artifacts: `evidence/STORY-004/` (`results.json`, `projects-*.png`, `full-page-*.png`, `print-preview-A4.pdf`, `story001-regression/`). Earlier builds' evidence is in `evidence/STORY-004/superseded/`.

- AC1: Pass. The sections in `main` are, in order, `#top` (hero) then `#projects`. Index rule "02 · Selected projects", `h2` "Selected Projects", meta "6 projects · 2023–2026".
- AC2: Pass. 6 cards at every width, in CV order. 1 column at 320 and 375, 2 columns at 768 and 1440. No tabs or carousel. No horizontal scroll.
- AC3: Pass (local build). The titles equal the BRD §15.1 names and the periods equal the "Period shown" column. The release gate is still open: all six names are flagged for owner confirmation, and nothing has been published.
- AC4: Pass. The descriptions and every CV point (3, 3, 3, 3, 3, 2) equal the BRD word for word. Figures are in amber and read as "approximately …" to screen readers.
- AC5: Pass. Labels equal the BRD §15.1 column; P4 has no label row. Labels show above the title on screen but follow it in reading order.
- AC6: Pass. Each card has its own theme (01 #8B93FF→#5EE1F0, 02 #B48CFF→#FF8FD1, 03 #4ADE9B→#5EE1F0, 04 #FFC56B→#FF8A65, 05 #60A5FA→#8B93FF, 06 #5EE1F0→#4ADE9B), with a fading grid and three abstract shapes (ring, dashed circle, dot). The shapes and big number are `aria-hidden` and `display: none` in print. 0 images and 0 links.
- AC7: Pass.
  - Hover: the gradient border goes to opacity 1, the card lifts `translateY(-6px)` with a glow, and the ring rotates.
  - Reduced motion: the border still appears, but the transform, glow and shape movement are `none`.
  - Scroll reveal: the elements below the fold start hidden, and after scrolling 7 of 7 are visible. With JavaScript disabled: no `js` class and 0 hidden. With reduced motion: no `js` class and 0 hidden. In print: 0 hidden.
  - Contrast: minimum 7.03:1 (section index). The preview date pill is worst case 11.4:1 across the six themes (computed over the brightest point of each gradient).
  - STORY-001 checks re-run: all pass at all 4 widths, with the name on one line at 320 after the minimum size was set to 36 px.
- Print (for STORY-008): white page, black text, decoration hidden, period and labels printed, cards not split. The page-count limit (at most 2) remains STORY-008's job.
- Requests: `/`, `/styles.css` and `/script.js` only (plus the browser's automatic `/favicon.ico`, handled in STORY-010). No fonts, no third parties.

Superseded by the React verification below.

## Notes

- Sources: PRD FR2, FR8, AC15; BRD §15.1 (P1–P6, label column, names shown, descriptions, release flags), §15.3 (project text), BR-R3, BR-R4, BR-R11; DESIGN.md §3, §6.3, §12A, §12B, Q11–Q15.
- Rewritten on 2026-12-06 after the owner moved Selected Projects after the hero and kept the names pending disclosure review. The earlier placeholder-only version (grey "Pending disclosure review" boxes) is replaced.
- DESIGN.md §12A (Q12), the anonymised titles (Q13) and the build order were approved by the owner on 2026-12-06.
- This is the first section to use the v0.8 section header, dividers and dark band, so it sets up those shared styles for the later section stories.
- Revised again on 2026-12-06 (owner instruction): CV project names, one-line descriptions and every CV point replace the anonymised titles; decorative CSS motif added to the preview. The earlier evidence for the anonymised version is in `evidence/STORY-004/superseded/`.
- Restyled on 2026-12-06 to the owner-approved v1.0 "Midnight gradient" direction (Q15): this story also carries the site-wide colour, typography, hero restyle and scroll reveal (`site/script.js`). Evidence for the v0.9 build is in `evidence/STORY-004/superseded/v0.9/`.
- 2026-12-06: owner requested a React + Vite + Tailwind rebuild before approving this story. The static v1.0 build is superseded; these criteria are re-verified on the React build in STORY-013, after which this story is presented for approval.
- 2026-12-06: all criteria re-verified on the React build in STORY-013 (`evidence/STORY-013/story004/`); all pass. Presented to the owner for approval together with STORY-013.
- 2026-12-06: AC6 and AC7 updated to the proposed DESIGN.md §12D (one accent colour, per-project 3D compositions, restrained tilt), approved by the owner on 2026-12-06.
- 2026-12-06: re-verified on the §12D React build in STORY-013 (`evidence/STORY-013/story004/`); all criteria pass. Presented to the owner for approval together with STORY-013.
- **Approved by the owner on 2026-12-06** on the §12D React build (STORY-013). Status: done. The release gate on project names (BRD §15.1) still applies before any publishing.
