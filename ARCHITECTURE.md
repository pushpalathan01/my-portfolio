# Architecture: React + Vite + Tailwind CSS

- **Version:** 0.1
- **Status:** **Approved by the owner on 2026-12-06** (Q16), including the self-hosted fonts (Q17). Nothing is deployed.
- **Date:** 2026-12-06
- **Inputs:** `BRD.md` v1.3, `PRD.md` v1.3, `DESIGN.md` v1.1 (§12C), `stories/`
- **Method:** E2E `react-js-developer` (inspect → plan → smallest architecture, minimal dependencies), `ui-engineering` (keep working behaviour, tokens before components), `ui-motion`, `ux-laws`.

## 1. What exists today (inspected 2026-12-06)

| Item | Finding |
|---|---|
| Runtime | Node 22.16.0, npm 11.6.2. Meets every engine range below (Vite 8 needs ^20.19 or ≥22.12). |
| Current site | `site/index.html`, `site/styles.css`, `site/script.js`: plain HTML/CSS/JS, v1.0 "Midnight gradient" hero and Selected Projects (STORY-001 done, STORY-004 in review). No `package.json`, no build. |
| Verification | Headless-Chrome checks over the DevTools protocol (no dependencies), with evidence in `evidence/`. These checks are reused against the React build. |
| Content source | BRD §15.1 and §15.3 (CV text, word for word). |

What must keep working: every STORY-001 and STORY-004 acceptance criterion, no photo, CV wording, no third-party requests, print, reduced motion, and content visible without JavaScript (PRD AC9).

## 2. Dependencies (latest compatible versions, checked with `npm view` on 2026-12-06)

| Package | Version | Why | Compatibility check |
|---|---|---|---|
| `react`, `react-dom` | 19.3.1 | UI | — |
| `vite` | 8.4.1 | Dev server and build | Node ^20.19 or ≥22.12 ✓ |
| `@vitejs/plugin-react` | 6.3.1 | React support in Vite | peer `vite ^8` ✓ |
| `tailwindcss`, `@tailwindcss/vite` | 4.3.5 | Styling (v4, CSS-first `@theme` tokens) | peer `vite ^5–^8` ✓ |
| `motion` | 15.0.1 | Section transitions, reveal, nav indicator, reduced-motion hook (`useReducedMotion`) | peer `react ^18 or ^19` ✓ |
| `typescript` | **6.0.3** | Typed content and components | 7.0.2 is newer, but `typescript-eslint` supports `<6.1` only, so 6.0.3 is the latest compatible |
| `@types/react`, `@types/react-dom` | 19.3.3, 19.3.0 | Types | — |
| `eslint`, `@eslint/js` | **9.39.5** | Linting | 10.x is newer, but `eslint-plugin-jsx-a11y` supports ESLint ≤9. Note: npm now shows ESLint 9 as no longer the current major; it still installs and runs with 0 vulnerabilities (open question for the owner, see STORY-012) |
| `typescript-eslint` | 8.74.0 | TS linting | ✓ with TS 6.0.3, ESLint 9 |
| `eslint-plugin-react-hooks` | 7.1.1 | Hooks rules | ✓ ESLint 9 |
| `eslint-plugin-jsx-a11y` | 6.10.2 | Accessibility linting | ✓ ESLint 9 |
| `globals` | 17.15.0 | ESLint globals | — |
| `vitest` | 5.1.2 | Unit and component tests | peer `vite ^6–^8` ✓ |
| `@testing-library/react`, `@testing-library/dom`, `jsdom` | 16.3.3, 10.4.2, **29.1.1** | Component tests | peer React 19 ✓. jsdom 31 (and its dependencies) needs Node ≥22.22, newer than the installed 22.16, so 29.1.1 is the latest that installs cleanly (found while running STORY-012) |
| `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono` | 5.3.0 | Self-hosted fonts (no third-party requests) | Adopted: the owner chose self-hosted fonts (Q17). The browser downloads only the Latin files (≈88 KB) |

Not added: a router (single page), a state library (no shared state), a UI kit or icon pack (a few inline SVGs), analytics, CSS-in-JS. Exact versions are pinned in `package-lock.json` when the foundation story runs.

## 3. Project structure

```
my-portfolio/
├── BRD.md · PRD.md · DESIGN.md · ARCHITECTURE.md   (docs stay at the root)
├── stories/ · evidence/ · design-review/
├── unpublished/profile-photo.jpg                   (never imported, never deployed)
├── legacy/site/                                    (today's plain site, moved here once the React build passes; reference only)
└── web/                                            (the React app; the only thing that is ever deployed: web/dist/)
    ├── index.html
    ├── package.json · package-lock.json
    ├── vite.config.ts · tsconfig.json · eslint.config.js
    ├── scripts/
    │   └── prerender.mjs        renders the app to static HTML at build time (PRD AC9)
    ├── public/
    │   └── favicon.svg          "PN" mark (STORY-010)
    └── src/
        ├── main.tsx             hydrates the prerendered HTML
        ├── App.tsx              page composition and section order
        ├── styles/
        │   └── index.css        Tailwind import, @theme tokens (DESIGN §12C), print layer
        ├── content/             the only place CV text lives, typed, copied from BRD §15.1 / §15.3
        │   ├── profile.ts       name, location, headline roles, summary, at-a-glance
        │   ├── projects.ts      P1–P6: name, period, description, labels, points, theme
        │   ├── experience.ts    STORY-003
        │   ├── skills.ts        STORY-005
        │   ├── education.ts     STORY-006
        │   └── contact.ts       email, LinkedIn, GitHub (STORY-002)
        ├── components/
        │   ├── layout/          Header (nav, STORY-007) · Footer · SkipLink · Section · SectionHeader
        │   ├── hero/            Hero · RoleHeadline · AtAGlance · HeroBackdrop
        │   ├── projects/        ProjectsSection · ProjectCard · ProjectPreview · TechTags · Figure
        │   ├── experience/ · skills/ · education/ · contact/
        │   └── ui/              Button · ExternalLink · Reveal (scroll reveal wrapper) · VisuallyHidden
        ├── hooks/
        │   └── useActiveSection.ts   IntersectionObserver for the current nav item
        └── test/
            ├── content.test.ts  CV text in src/content equals BRD §15 word for word; no photo; labels per §15.1
            └── *.test.tsx       component behaviour (headline list, figures read as "approximately", etc.)
```

**Rules**
- Components never hard-code CV text; they read `src/content/`. `content.test.ts` fails the build if any text drifts from the BRD.
- Semantic HTML first (`header`, `nav`, `main`, `section`, `article`, `ol/ul`, `dl`); Tailwind for styling; no clickable `div`s.
- Motion lives in two places only: `Reveal` and the nav indicator, plus Tailwind transitions for hover. Both read `useReducedMotion()`.

## 4. Build, run and verify (no deployment)

| Command (in `web/`) | Does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Type-check, Vite build, then `scripts/prerender.mjs` writes the fully rendered HTML into `dist/index.html` |
| `npm run preview` | Serves `dist/` locally for review |
| `npm run lint` · `npm test` | ESLint (incl. a11y rules) · Vitest |
| `npm run verify` | Build, then the existing headless-Chrome checks against `dist/` at 320 / 375 / 768 / 1440 px, saving evidence |

**Why prerender:** a plain React app shows nothing until JavaScript runs. Prerendering at build time keeps PRD AC9 (content visible without JavaScript), gives instant first paint, and keeps search engines and the print view working. It is a short script using `react-dom/server`; no extra framework.

**Deployment:** none. `web/dist/` is produced locally only. Hosting stays TBD (BRD O2), and the release gate on project names (BRD §15.1) still applies.

## 5. Migration plan

1. STORY-012 creates `web/` with the foundation (tokens, content modules, prerender, lint, tests) and an empty page shell.
2. STORY-001 and STORY-004 are rebuilt in React to the §12C design and must pass all their existing checks plus the new ones.
3. Only then is `site/` moved to `legacy/site/` (not deleted). **Done on 2026-12-06** after the owner approved STORY-013.
4. The remaining stories are built in React only.
