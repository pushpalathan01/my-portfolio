# STORY-012: React, Vite and Tailwind foundation

Status: done
Platforms: web
Depends on:

As a portfolio owner, I want the site rebuilt on React, Vite and Tailwind CSS with a safe, tested foundation, so that the new design can be built quickly without losing content accuracy, accessibility or the no-JavaScript fallback.

## Acceptance Criteria

- AC1: `web/` exists with exactly the dependencies in `ARCHITECTURE.md` §2 (pinned in `package-lock.json`), and `npm install`, `npm run lint`, `npm test` and `npm run build` all succeed on Node 22.16. `npm audit` reports no high or critical issues.
- AC2: The DESIGN.md §12C tokens (colours, project themes, radii, motion durations and easing) are defined once in Tailwind's `@theme`, and the fonts follow the owner's Q17 decision. The text colour pairs are checked at WCAG AA or better.
- AC3: All CV content that exists so far (profile, the hero summary, At a glance, P1–P6) lives in typed `web/src/content/` modules, and `content.test.ts` proves it equals BRD §15.1 and §15.3 word for word. Changing one word makes the test fail.
- AC4: `npm run build` prerenders the page: `dist/index.html` contains the full text with JavaScript disabled, and the page hydrates with no console errors or warnings when JavaScript runs.
- AC5: The page shell has a skip link, `header`, `main` and `footer` landmarks, one `h1`, `lang="en"`, a reduced-motion-aware `Reveal` component and a `useReducedMotion` path. It makes no requests to other domains, and no photo file is present anywhere under `web/`.
- AC6: A React mock-up of the hero and one project card in the §12C design is shown to the owner (screenshots at 375 and 1440 px), before STORY-013 starts.

## Evidence

Verified on 2026-12-06 on Node 22.16.0. The browser checks ran in headless Chrome over the DevTools protocol against `vite preview` of `web/dist/` (local only, nothing deployed). Artifacts: `evidence/STORY-012/` (`results.json`, `mockup-*.png`, `verify-story012.mjs`).

- AC1: Pass. `web/package.json` pins the ARCHITECTURE §2 versions exactly. `npm install`, `npm run lint` (0 problems), `npm test` (29 passed) and `npm run build` succeed. `npm audit`: 0 vulnerabilities. Two compatibility pins are recorded in ARCHITECTURE §2: jsdom 29.1.1 (jsdom 31 needs Node ≥22.22), and ESLint 9.39.5 kept as approved (npm marks it as no longer the current major; open question for the owner).
- AC2: Pass. The §12C colours, six project themes, radii, durations and easing are defined once in `@theme` (`web/src/styles/index.css`). Fonts follow Q17: Inter Variable and JetBrains Mono Variable, bundled and served from the site itself; only the two Latin files load (≈88 KB). Contrast measured in the browser over 68 text nodes at 320, 375 and 1440 px: lowest 5.29:1 (the "At a glance" labels); the preview pills reuse the v1.0 colours (worst case 11.4:1).
- AC3: Pass. `web/src/content/profile.ts` and `projects.ts` hold the text. `src/test/content.test.ts` reads `BRD.md` and `DESIGN.md` and checks the name, location, role headline, summary, At a glance, the Q18 highlights, and P1–P6 names, periods, descriptions, labels and every point. Mutation check: changing "cutting" to "reducing" in P1 and "Proven" to "Demonstrated" in the summary made exactly those 2 tests fail; restoring them passed again.
- AC4: Pass. `dist/index.html` is prerendered (about 18 KB of markup). With JavaScript disabled: one h1 "Pushpalatha N", the full summary, roles, highlights, At a glance, the section header and all 6 cards with every point (3, 3, 3, 3, 3, 2); 0 of 7 reveal elements hidden. With JavaScript on, the page hydrates at 320, 375 and 1440 px with 0 console errors or warnings.
- AC5: Pass.
  - Shell: `lang="en"`, the skip link is the first focusable element and targets `#main`; `banner`, `main` and `contentinfo` landmarks; one h1.
  - `Reveal`: hides content only after the script has run, under no-preference motion. Before scrolling 7 hidden; after scrolling 0 hidden. With reduced motion it creates no observer, so 0 hidden; the entrance and the background drift are `none`, and hover shows the border only (no lift or spotlight).
  - Requests: only the page, one JS, one CSS and two font files, all same-origin. 0 third-party requests.
  - Images: 0 images on the page and no image files under `web/src` or `web/public` (checked by test).
  - Print: 0 hidden, decoration hidden, white page, black text.
- AC6: Mock-up ready for the owner's review: `mockup-first-screen-1440.png`, `mockup-first-screen-375.png`, `mockup-full-page-1440.png`, `mockup-full-page-375.png`, `mockup-card-hover-1440.png` (hover: lift −6 px, gradient border, pointer spotlight, ring rotates). **Approved by the owner on 2026-12-06.**

**Approved by the owner on 2026-12-06** (AC6 mock-up). ESLint stays at 9.39.5, the recommended option, since the owner's approval named no change. Status: done.

## Notes

- Sources: owner request of 2026-12-06 (React + Vite + Tailwind CSS); `ARCHITECTURE.md`; DESIGN.md §12C, Q16–Q18; PRD NFR6, NFR7, NFR9–NFR12.
- `ARCHITECTURE.md` (Q16), fonts (Q17: self-hosted Inter + JetBrains Mono) and the build order approved by the owner on 2026-12-06.
- Nothing is deployed. `web/dist/` is local only.
- Skills: react-js-developer, ui-engineering, ui-motion, ux-laws, qa-engineer.
- The mock-up renders all six cards (same component, data from `projects.ts`) so the "6 projects" meta line is true; full STORY-001/004 re-verification, print and polish are STORY-013. The header shows only the PN mark; navigation is STORY-007.
