# Product Requirements Document

- **Version:** 1.4
- **Status:** v0.7 **approved** and the v0.8 photo change **confirmed** by the owner on 2026-12-06. v0.9 records the owner's photo decisions of 2026-12-06 (exact photo, an addition to the approved design, not printed). v1.0 records the owner's decision of 2026-12-06 to remove the profile photo completely. v1.1 records the owner-approved move of Selected Projects directly after the hero and proposes how projects appear while their names are pending disclosure review. v1.3 records the owner-approved (2026-12-06) rebuild in React + Vite + Tailwind CSS (`ARCHITECTURE.md`, DESIGN.md §12C, Q16–Q18). Shown for owner review. The open questions below remain open.
- **Date:** 2026-12-06
- **Owner:** Pushpalatha N
- **Business context:** `BRD.md`. Sources (S1–S7), the content register (C1–C19, P1–P6), open items (O1–O3) and risks (R1–R6) are defined there.
- **Template:** `e2eengine-main/templates/PRD.md`

### Change log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-06 | First draft |
| 0.2 | 2026-12-06 | Owner decisions applied: S1 is the source of truth; GitHub and LinkedIn added; phone removed; audience narrowed to recruiters and hiring managers; projects gated by disclosure review; no photo; print-to-A4 proposed (FR12); CV download TBD pending PDF review |
| 0.3 | 2026-12-06 | Owner correction: the Streakify Technologies role is a past role, shown as "2023–2026" (never "Present"); 3 years' experience and employer confirmed |
| 0.4 | 2026-12-06 | Project list fixed to the six projects in S1, all pending disclosure review; projects that appear only on the old site removed |
| 0.5 | 2026-12-06 | Role headline, job title, experience bullets, summary, email and "CGPA 9.4" confirmed (text in BRD §15.3); About limited to the CV summary; Download CV pending a phone-free PDF; broken Core Features row fixed |
| 0.6 | 2026-12-06 | New role headline "Full Stack Developer \| MERN Stack Developer \| Software Engineer" (BRD C3, S7) in the hero, Contact, page title and print header; no employment or availability claims (BRD BR-R10, AC13) |
| 0.7 | 2026-12-06 | Owner's Phase 2 UI decisions: About merged into the hero (FR4); Copy Email button (FR13); Print / Save as PDF kept (FR12, AC12); system fonts only (NFR9); no typing animation (NFR10); technology labels only where the CV names them (FR8, AC15) |
| 0.8 | 2026-12-06 | Owner-approved profile photo added to the hero (FR14, AC5), shown unedited |
| 0.9 | 2026-12-06 | v0.8 confirmed. Photo shown whole and unstyled as an addition to the approved design; excluded from print (FR12, FR14, AC5, AC12) |
| 1.0 | 2026-12-06 | Owner decision: profile photo removed completely. FR14 and AC5 withdrawn; FR12 and AC12 no longer mention the photo; the page has no photo anywhere |
| 1.2 | 2026-12-06 | Owner instruction: project cards use the CV project names, a one-line description and every CV point (FR8). Public release of each name is gated on owner confirmation (BRD §15.1). |
| 1.3 | 2026-12-06 | **Approved by the owner on 2026-12-06:** owner requested React + Vite + Tailwind CSS. NFR6 (static, no build) replaced by a prerendered static build; NFR7/AC9 kept through build-time prerendering; NFR9 changed to self-hosted Inter + JetBrains Mono (DESIGN Q17); NFR10 widened to the §12C motion budget; new NFR11 (dependencies) and NFR12 (content drift test). Phase table and future scope updated. |
| 1.4 | 2026-12-06 | **Approved by the owner on 2026-12-06:** owner brief for a premium, dashboard-inspired design (DESIGN.md §12D, Q19–Q22). FR1 adds the full-screen desktop hero; FR8 adds a distinct abstract 3D composition per project in one accent colour; new FR15 (one accent colour); NFR10 moves to the §12D motion and performance budget (CSS 3D only, no WebGL). No content changes. |
| 1.1 | 2026-12-06 | Owner decision: "Selected Projects" directly after the hero, before Experience (FR2, FR8). Approved by the owner on 2026-12-06: project cards under the anonymised titles while names are pending disclosure review (FR8; DESIGN.md §12A, Q13) |

## Product

A static, single-page portfolio website for Pushpalatha N, full-stack engineer, Karnataka, India. It is built with React, Vite and Tailwind CSS and shipped as prerendered static files (owner request, 2026-12-06; `ARCHITECTURE.md`, pending approval). The first UI was built in plain HTML, CSS and JavaScript. It offers contact by email, LinkedIn and GitHub, and has no backend.

## Problem

Recruiters and hiring managers need a quick, trustworthy view of the owner's role, experience, skills and projects, and an easy way to get in touch. The current site (S2) is out of date with the CV (S1) and has no LinkedIn or GitHub links.

## Target Users

| Persona | Primary task | Typical device |
|---|---|---|
| Recruiter (primary) | Confirm role fit, years of experience and stack; open LinkedIn or email | Phone |
| Hiring manager or engineer (primary) | Assess depth through experience, projects and GitHub | Desktop |

Freelance clients are out of scope for this release.

## Goals

BRD G1–G5: understand the owner at a glance; check the details; reach email, LinkedIn or GitHub in one action; publish only confirmed facts; show frontend quality in the site itself.

## Non-Goals

- No backend, database, contact form, authentication or CMS.
- No framework, library or build tool beyond those listed in `ARCHITECTURE.md` §2 (React, Vite, Tailwind CSS, Motion and the dev tooling), once the owner approves it. No router, state library, UI kit, CMS or server rendering at request time.
- No analytics, cookies or third-party scripts.
- No public phone number.
- No content aimed at freelance clients.
- No blog or multiple languages.
- No hosting or deployment work in this release (decided later).

## User Stories

These are draft outlines. The E2E `story-writer` skill turns them into `stories/` files **only after** the owner explicitly approves this PRD.

1. As a recruiter, I see the owner's name, role, location and core stack on the first screen, so I can judge fit within seconds.
2. As a recruiter, I can open the owner's email, LinkedIn or GitHub from the first screen and from the contact section, and copy the email address with one click.
3. As a hiring manager, I can read the professional experience with employer, title, dates and achievements.
4. As a hiring manager, I can browse the approved projects with period, achievements and the technologies the CV names for them.
5. As a hiring manager, I can scan technical skills grouped by area.
6. As any visitor, I can see education and courses.
7. As a recruiter, I can download the owner's CV (once the final PDF is approved).
8. As a keyboard or screen-reader user, I can reach and operate every part of the page.
9. As a phone user, I can read and use every section without zooming or scrolling sideways.
10. As a hiring manager, I can print or save the page as a tidy A4 document.

## Core Features

| Feature | Content (BRD §15.1) | Status |
|---|---|---|
| Sticky navigation to every section, with the current section highlighted | — | Ready to design |
| Hero (includes the About content): name, role headline, location, complete CV summary, at-a-glance facts, actions (Email, LinkedIn, GitHub; Download CV once available) | C1, C2, C3, C4, C9, C13, C15, C16, C18 | Confirmed; Download CV pending (C18) |
| Technical skills by area: Frontend, Backend, Database, DevOps & Tools | C10 | Confirmed |
| Experience | C5–C8 | Confirmed: Full Stack Engineer, Streakify Technologies Pvt Ltd, 2023–2026, 8 CV bullets |
| Projects: the six projects in S1 only (P1–P6) | P1–P6 | All pending disclosure review; URLs TBD |
| Education and courses | C11, C12 | Confirmed ("CGPA 9.4"); course link TBD |
| Contact: email, LinkedIn, GitHub (no phone) | C13, C15, C16 | Confirmed |
| Footer with copyright and back-to-top link | — | Ready to design |
| Print / Save as PDF (A4) | All published content | Decided: keep (DESIGN.md §9) |
| Copy Email button | C13 | Decided: include |

The page shows no profile photo (owner decision, 2026-12-06; BRD C17 withdrawn).

## Business Rules

From BRD §12:

- S1 is the source of truth; differences from S2 are flagged, never chosen silently.
- Only owner-supplied URLs are used.
- Projects are published only after disclosure review.
- Metrics are quoted exactly as in S1.
- No phone number. No profile photo (BRD BR-R7).
- No phase starts without explicit owner approval, and Claude never marks anything approved.

## Functional Requirements

| ID | Requirement |
|---|---|
| FR1 | The page opens with a hero showing name, the role headline "Full Stack Developer \| MERN Stack Developer \| Software Engineer" (BRD C3, word for word) and location. The \| separators are visual only: screen readers hear the three roles as a list. On screens 1024 px and wider the hero fills at least the viewport height (DESIGN.md §12D). |
| FR2 | The navigation links to every published section (Projects, Experience, Skills, Education, Contact, in page order; there is no About item), stays reachable while scrolling, and marks the current section with `aria-current`. |
| FR3 | The hero offers Email (`mailto:`), LinkedIn and GitHub actions, plus Download CV once C18 is approved. External links open in a new tab with `rel="noopener noreferrer"` and an accessible label saying they open externally. |
| FR4 | There is no separate About section. The hero shows the complete CV summary word for word (BRD §15.3), directly under the role headline. There is no strengths list or other claim beyond S1, and the CV wording is never changed. |
| FR5 | The Skills section lists the S1 skills grouped by area. |
| FR6 | The Experience section shows Full Stack Engineer, Streakify Technologies Pvt Ltd, Bangalore, Karnataka, IN, with the 8 bullets from BRD §15.3 word for word. The Streakify Technologies role is shown as **2023–2026**, and no part of the page or its metadata describes it as current or uses "Present" (BRD BR-R9). |
| FR7 | The Education section shows "Bachelor of Computer Applications (BCA), Koshys Institute of Management Studies, 2020–2023, CGPA 9.4", plus the course from S1. The course is plain text unless the owner supplies a URL. |
| FR8 | The "Selected Projects" section sits directly after the hero and shows one card per project, in CV order. Each card shows the CV project name, the period, the supported technology labels (BRD BR-R11 and the §15.1 label column; none for P4), the owner-approved one-line description and every CV point for that project word for word (BRD §15.3). A decorative CSS preview tops each card, with its own abstract 3D composition in the single accent colour (DESIGN.md §12D); nothing in it resembles an interface, chart or logo; a screenshot appears only if the owner supplies one, and a link only if the owner supplies the URL. No build containing a name flagged in BRD §15.1 is published until the owner confirms it. If no project remains, the section and its navigation item are left out. |
| FR9 | The Contact section repeats the name and role headline (C3), with no availability statement (BR-R10), and offers email (`mailto:pushpalatha6000@gmail.com`), LinkedIn (https://www.linkedin.com/in/pushpalatha-n-909841450/) and GitHub (https://github.com/pushpalathan01). No phone number appears anywhere on the page or in its metadata. |
| FR10 | Download CV serves a PDF from inside the project, but only once the owner supplies a version without the phone number and approves it. Until then the button is not shown. |
| FR11 | A content trace table maps every published fact to its source (S1 or S6) and its confirmation status. Nothing marked Confirm, Pending or TBD appears on the published page. |
| FR12 | A "Print / Save as PDF" button (footer and Contact) opens the browser's print dialog; Ctrl/Cmd+P gives the same result. A print stylesheet produces a clean A4 output of the published content: navigation, buttons, and placeholders hidden; black on white; link URLs printed beside the link text; approved projects not split across pages; no phone number; at most 2 pages (DESIGN.md §9). |
| FR13 | A "Copy" button next to the email address copies `pushpalatha6000@gmail.com` exactly. On success it shows and announces "Copied" (`aria-live="polite"`) for about 2 s. If copying fails, the address is selected with a hint to copy manually. Without JavaScript the button is hidden and the `mailto:` link still works. |
| FR14 | **Withdrawn** (owner decision, 2026-12-06): no profile photo appears anywhere on the page, on screen or in print (DESIGN.md §11.1, Q10). |
| FR15 | Visual system: a deep navy base with one primary accent colour (electric blue) and its tints; no second accent hue (DESIGN.md §12D, Q19). Every text pair meets WCAG AA. |

## Non-Functional Requirements

| ID | Requirement | Verification |
|---|---|---|
| NFR1 | Accessibility: WCAG 2.2 AA. Landmarks, skip link, visible focus, text contrast ≥ 4.5:1, `prefers-reduced-motion` respected | Lighthouse Accessibility ≥ 95, plus a manual keyboard and screen-reader pass |
| NFR2 | Responsive from 320 px to 1440 px+ wide, with no horizontal scroll | Screenshots at phone and desktop widths |
| NFR3 | Lighthouse Performance ≥ 90 on mobile; assets optimised | Lighthouse mobile |
| NFR4 | SEO basics: title ("Pushpalatha N · Full Stack Developer \| MERN Stack Developer \| Software Engineer"), meta description, Open Graph tags, a single `h1`, logical headings; Lighthouse SEO ≥ 95 | Lighthouse |
| NFR5 | Works in current Chrome, Safari, Firefox and Edge, and on iOS Safari and Android Chrome | Manual check |
| NFR6 | Static output only: `web/dist/` contains prerendered HTML, CSS, JS and assets; no server code. Built with Vite from React + Tailwind (`ARCHITECTURE.md`) | Build output inspection |
| NFR7 | All content readable with JavaScript disabled (guaranteed by build-time prerendering) | Load `dist/` with JS off |
| NFR8 | No cookies, trackers or third-party requests (links to LinkedIn and GitHub are fine; no embeds) | Network panel |
| NFR9 | Fonts: self-hosted Inter Variable and JetBrains Mono Variable, bundled and served from the site itself (owner decision Q17, 2026-12-06), with system-font fallbacks. No third-party font requests | Network panel, file inspection |
| NFR10 | No typing or text-writing animation. Motion follows the DESIGN.md §12D budget: the only continuous motion is the hero 3D object's slow turn and the highlights' bob, paused when off screen or the tab is hidden; everything else only on load, scroll-into-view, hover, press or navigation. 3D uses CSS transforms only (no WebGL, canvas or new dependencies). All of it is static under `prefers-reduced-motion: reduce` | Code review, reduced-motion check, Lighthouse mobile (NFR3) |
| NFR11 | Dependencies limited to `ARCHITECTURE.md` §2, pinned in `package-lock.json`; `npm audit` shows no high or critical issues; lint, type-check and tests pass before any story is marked done | `npm run lint`, `npm test`, `npm run build`, `npm audit` |
| NFR12 | CV text lives only in `web/src/content/`; an automated test fails if it differs from BRD §15 word for word | `npm test` |

## Success Metrics

BRD M1–M5, verified with recorded evidence before the owner reviews the built UI. M6 is tracked by the owner.

## MVP Scope

| Phase | Deliverable | Gate |
|---|---|---|
| 1 | BRD and PRD (this document) | **Approved by the owner, 2026-12-06** |
| 2 | UI proposal (`DESIGN.md`): structure, visual direction, design principles, Print / Save as PDF design | Owner decisions recorded 2026-12-06; **final approval pending** |
| 3 | First UI in plain HTML/CSS/JS meeting FR1–FR13 and NFR1–NFR10, verified in a browser | Owner approval |
| — | Framework decision | **Owner requested React + Vite + Tailwind CSS on 2026-12-06**; structure in `ARCHITECTURE.md`, awaiting approval |
| 4 | React rebuild (STORY-012 foundation, then each story re-verified in React) | Owner approval per story |

The UI can be designed and built with confirmed content and clearly marked placeholders. Nothing is **published** until BAC1 (BRD §21) is met.

## Future Scope

Requires owner approval; not committed:

- A detail page or case study per approved project.
- Dark mode.
- Hosting and CI/CD (E2E `app-deployment`, `ci-cd-pipeline`).

## Acceptance Criteria

- AC1: Every published section shows only content marked Confirmed in BRD §15.1. The FR11 trace table has no open entries for published items.
- AC2: At 375 px and 1440 px widths, the email, LinkedIn and GitHub links are each reachable in one action from the first screen.
- AC3: The LinkedIn and GitHub links point exactly to the URLs in FR9.
- AC4: No phone number appears in the HTML, metadata, or any linked or downloadable file. The CV PDF is checked as well (BRD R5).
- AC4a: The Streakify Technologies role reads "2023–2026", experience reads "3 years", and the word "Present" does not appear for this role anywhere on the page or in its metadata.
- AC5: The page contains no profile photo: no `img` of the owner on screen or in print, and no photo file in the published `site/` folder.
- AC6: Every interactive element can be operated by keyboard with visible focus, and the skip link works.
- AC7: Lighthouse on mobile: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 90, with the scores recorded.
- AC8: No horizontal scroll at 320 px, with screenshots recorded at phone and desktop widths.
- AC9: With JavaScript disabled, all content is visible.
- AC10: With `prefers-reduced-motion: reduce`, non-essential animation is off.
- AC11: No network requests to third-party domains on page load.
- AC12: The print preview at A4 shows all published content with no navigation or buttons, and link URLs are visible.
- AC13: The role headline reads exactly "Full Stack Developer \| MERN Stack Developer \| Software Engineer" in the hero and Contact sections. No text on the page or in its metadata states or implies current employment or availability.
- AC14: The Copy button copies exactly `pushpalatha6000@gmail.com`, "Copied" is announced to screen readers, and with JavaScript off the button is absent while the `mailto:` link works.
- AC15: Every project technology label matches the label column in BRD §15.1. A project with no labels there shows none.
- AC16: The network panel shows no font-file requests, and no typing animation exists on the page.
- AC17: There is no About section or navigation item, and the hero shows the complete CV summary word for word.

## Open Questions

Full detail is in BRD §15.1 and §15.2. All content conflicts between the CV and the old site are resolved.

**Pending disclosure review:** P1–P6, each to be published with its name, anonymised, or omitted.

**Pending from the owner:** a CV PDF without the phone number (C18).

**TBD:**

- Project URLs (P1–P6)
- Course URL (C12)
- Hosting (O2)
- Old site's future (O3)

**Decided (2026-12-06):** Print / Save as PDF kept; Copy Email button; system fonts; no typing animation; About merged into the hero; technology labels only as named in the CV.
