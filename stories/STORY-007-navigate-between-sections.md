# STORY-007: Navigate between sections

Status: done
Platforms: web
Depends on: STORY-001, STORY-002, STORY-003, STORY-004, STORY-005, STORY-006

As a visitor on any device, I want to jump to any section and always know where I am, so that I can find what I need quickly.

## Acceptance Criteria

- AC1: The top bar stays visible while scrolling and links to Projects, Experience, Skills, Education and Contact, in that order (owner decision Q11, 2026-12-06). There is no About link, and the Projects link is absent when that section is absent.
- AC2: While a section is in view, its navigation link is marked as current both visually (by more than colour alone) and for screen readers.
- AC3: At 375 px the section links appear in a horizontally scrollable strip (no hamburger menu), and the page itself never scrolls sideways.
- AC4: The first Tab press reveals a "Skip to content" link that moves focus to the main content.
- AC5: A "Back to top" link in the footer returns to the top of the page. With reduced motion turned on, all in-page jumps are instant, not animated.
- AC6: With JavaScript disabled, every navigation link still reaches its section.

## Evidence

Verified on 2026-12-06 on the §12D React build (`web/dist/`, served locally with `vite preview`; nothing deployed) in headless Chrome over the DevTools protocol at 375, 768 and 1440 px (with real mouse clicks and key presses). I also looked at the screenshots. Artifacts: `evidence/STORY-007/` (`results.json`, `header-top-375.png`, `header-top-1440.png`, `nav-current-skills-375.png`, `nav-current-skills-1440.png`, `nav-current-contact-375.png`, `skip-link-1440.png`, `nojs-contact-375.png`, `regression/`, `story007.mjs`). Code: `web/src/components/layout/Header.tsx`, `navItems.ts`, `web/src/hooks/useSectionScroll.ts`. Unit test `web/src/test/Header.test.tsx` (44 tests pass); lint 0 problems.

- AC1: Pass. The top bar stays at the top of the screen after every jump (top 0). Its links are Projects, Experience, Skills, Education and Contact, in that order, plus the PN mark (back to top) and an Email button (`mailto:`). There is no About link. The Projects link is generated only when projects exist (`navItems.ts`), and a unit test checks that the links match the page's sections in order.
- AC2: Pass. After jumping to each section at each width, exactly that link has `aria-current="location"`. It is marked by a pill behind it (aligned with the link) and a 2 px underline (scale 1 vs 0 on the others), in addition to the colour change. Scrolling by hand (not clicking) also moves the marker. At the top of the page no link is marked.
- AC3: Pass. At 375 px the links form a second row that scrolls sideways (`overflow-x: auto`), fading at the right edge. There is no menu button. The current link is scrolled into view inside the strip (for example "Contact" at the end). The page never scrolls sideways at any width. Links are 44 px tall; the Email button is 48 px on phones.
- AC4: Pass. The first Tab shows "Skip to content" on screen; Enter moves focus to `main`. Tab order: Skip to content › PN › Projects › Experience › Skills › Education › Contact › Email › Email me ….
- AC5: Pass. The footer's "Back to top" returns to scroll position 0 at every width. With reduced motion, `scroll-behavior` is `auto`: 60 ms after clicking a link, the section is already in place, Back to top is already at 0, and the pill has no transition.
- AC6: Pass. With JavaScript disabled, every link (at 375 and 1440 px) reaches its section, and each section heading lands just below the bar, not under it. Without JavaScript the bar is always solid.
- Also checked:
  - Each jump lands the section 15 px below the bar (`scroll-padding-top` follows the bar height: 7rem on phones, 4rem from 768 px).
  - The 2 px progress line reaches full width at the page end.
  - On desktop the bar is transparent at the top and frosted with a hairline border once scrolled. The bar is hidden in print.
- Regression: STORY-001, 002, 003, 004, 005, 006, the §12D design and motion checks and the STORY-013 keyboard checks all pass again (`evidence/STORY-007/regression/`). The hero actions are still in the first screen at 320, 375, 768 and 1440 px.

## Notes

- Sources: PRD FR2, NFR7; DESIGN.md §3, §6.1, §10.
- Depends on the content stories because the navigation can only be verified once its target sections exist.
- React rebuild: sticky frosted bar, sliding current-section pill (Motion), scroll-progress line and smooth scrolling per DESIGN.md §12C; reduced motion gives instant changes.
- 2026-12-06: built to DESIGN.md §12D (the navigation, recoloured to the single accent) (approved by the owner on 2026-12-06).
- 2026-12-06: built and verified (see Evidence); presented to the owner for review. Two implementation choices for the owner:
  - The sliding pill uses a CSS transform instead of Motion's shared-layout animation (DESIGN.md §12C wording). It looks and behaves the same, but loads less JavaScript.
  - On phones the two-row bar is always frosted, not transparent at the top, because the hero's 3D planes showed through the link strip. The hero's 3D object moved down by the strip's height on phones.
- **Approved by the owner on 2026-12-06**, including both choices: the phone bar stays frosted at all times, and the pill slides with a CSS transform instead of Motion. Status: done.
