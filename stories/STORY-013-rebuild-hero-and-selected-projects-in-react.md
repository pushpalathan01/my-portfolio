# STORY-013: Rebuild hero and Selected Projects in React

Status: done
Platforms: web
Depends on: STORY-012

As a recruiter or hiring manager, I want the introduction and the six projects presented in a polished, interactive layout, so that I can quickly see who the owner is and what they have built.

## Acceptance Criteria

- AC1: Every STORY-001 and STORY-004 acceptance criterion passes again on the React build (`web/dist/`) at 320, 375, 768 and 1440 px, using the same automated checks: exact CV text, the name on one line, no photo, Selected Projects directly after the hero, 6 cards, the labels, no links or images, and the "approximately" reading of the figures.
- AC2: The hero follows DESIGN.md §12D: at least the full viewport height at 1024 px and wider; the CSS-only 3D object (slow turn, pointer tilt on fine pointers, a small accent on phones); the Q18 highlights floating around it on desktop and as chips on phones, with the approved wording; At a glance as a four-cell strip; the first-load entrance; one accent colour.
- AC3: The project cards follow DESIGN.md §12D: one consistent layout; a large preview with its own abstract 3D composition per project (P1–P6 as listed in §12D) in the single accent; a hover tilt of at most 4° with lift, accent edge and glow, on fine pointers only; staggered scroll reveal.
- AC4: With `prefers-reduced-motion: reduce` the 3D object and highlights are static and there is no entrance, reveal, tilt, lift or parallax. All content is visible immediately; only colour and edge changes remain. Continuous motion pauses when the hero is off screen or the tab is hidden.
- AC5: With JavaScript disabled, the prerendered page shows all hero and project content with nothing hidden. Keyboard focus is visible on every focusable element, and the tab order follows the reading order.
- AC6: All text meets WCAG AA (at least 4.5:1), including the preview pills. Only one accent hue is used. There are no requests to other domains, no new dependencies, and print shows black text on white with the 3D object and compositions hidden. Lighthouse mobile performance is at least 90.

## Evidence

Verified on 2026-12-06 on the §12D build, against `vite preview` of the prerendered `web/dist/` (local only, nothing deployed). Checks ran in headless Chrome over the DevTools protocol at 320×640, 375×812, 768×1024 and 1440×900, plus 1024×768 and 1920×1080 for the hero height; screenshots and the print PDF were also looked at. `npm run lint` 0 problems, `npm test` 29 passed, `npm audit` 0 vulnerabilities, no new dependencies. Artifacts: `evidence/STORY-013/` (`story001/`, `story004/`, `design-motion/`, `focus/`, `lighthouse/`, and the check scripts). The earlier §12C run is in `superseded-v1.1-12C/`.

- AC1: Pass. The STORY-001 and STORY-004 checks were re-run, with selectors updated only for the §12D markup.
  - STORY-001 at all 4 widths: one h1 "Pushpalatha N" on one line; eyebrow, name and roles in the first screen; summary exact; At a glance exact; order location › name › roles › summary › At a glance; one role per line at 320/375 with no separators; no banned words; 0 images on screen and in print; no horizontal scroll. At 1440 the headline wraps after "MERN Stack Developer |", as in the approved static build.
  - STORY-004 at all 4 widths: `top` then `projects`; header text exact; 6 cards, 1 column at 320/375 and 2 at 768/1440; titles, periods, descriptions, labels and every point equal the BRD; P4 has no label row; figures read "approximately …"; compositions and numbers `aria-hidden`; 0 images and 0 links in cards.
- AC2: Pass. Hero height 900 at 1440×900, 1080 at 1920×1080 and 829 at 1024×768 (at least the viewport). The CSS 3D object turns (`spin`), tilts towards the pointer on fine pointers and is a small accent at the top right on phones. The Q18 highlights float around it on desktop and are chips on phones, with the approved wording (test). At a glance is a four-cell strip. The entrance runs on first load. Only one hue: every saturated colour on the page is blue, hue 215°–222°.
- AC3: Pass. Six distinct compositions in one layout (`comp--1` … `comp--6`: stacked tiles, orbit rings, wireframe cubes, hexagonal prisms, nested frames, dot wave). Hover on a fine pointer: tilt follows the pointer, measured at most 3.97° at the card corner (limit 4°); composition lifts 40 px; accent edge and glow. Reveal: 7 hidden before scrolling, 7 of 7 shown after, cards 60 ms apart.
- AC4: Pass. Reduced motion: object turn `none`, no entrance, 0 hidden, no tilt (transform `none`), no lift or glow; only the edge colour changes. Continuous motion is paused when the hero is scrolled off screen (`data-paused` set) and resumes when it returns.
- AC5: Pass. JavaScript disabled: all hero text, the three highlights and all 6 cards present, 0 hidden. Keyboard: Skip to content › PN › Selected projects ↓ (desktop only) › Back to top, matching reading order; each shows a 2 px blue focus ring when focused and is on screen; Enter on the skip link moves focus to `main`. No console errors or warnings at any width, with or without reduced motion.
- AC6: Pass.
  - Contrast: lowest 5.64:1 on the page; 7.3:1 lowest in Selected Projects.
  - Requests: the page, one JS, one CSS and two font files, all same-origin.
  - Print: white page, black text; object, compositions, grid and footer hidden; highlights, periods, labels and figures printed in black; cards not split; 3 A4 pages (`story004/print-preview-pages.png`). Bringing it to at most 2 pages is STORY-008.
  - Lighthouse 13.7.0, mobile, against the local preview: Performance 100 (FCP and LCP 0.8 s, TBT 0 ms, CLS 0), Accessibility 100, Best Practices 96, SEO 82. The Best Practices and SEO deductions are the missing favicon (404), meta description and `robots.txt`, all owned by STORY-010.

**Approved by the owner on 2026-12-06** (§12D build). Status: done. `site/` moved to `legacy/site/`.

## Notes

- Sources: DESIGN.md §12B, §12C; `ARCHITECTURE.md`; STORY-001 and STORY-004 (whose acceptance criteria this story re-verifies in React); BRD §15.1, §15.3 (content and the release gate on project names).
- When this story passes, `site/` moves to `legacy/site/` (not deleted).
- The release gate is unchanged: no build containing an unconfirmed project name is published.
- 2026-12-06: before approving, the owner asked for a premium, dashboard-inspired refinement (DESIGN.md §12D, Q19–Q22). AC2, AC3, AC4 and AC6 now follow §12D; the owner approved §12D and the concept (`design-review/v1.2/`) on 2026-12-06.
