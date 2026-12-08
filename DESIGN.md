# Design: Phase 2 UI Proposal

- **Version:** 1.2
- **Status:** v0.3 **approved by the owner on 2026-12-06**. v0.5 records the owner's photo decision of 2026-12-06: the exact photo is added to the hero as an addition to the approved v0.3 layout, and it is left out of print. v0.6 records the owner's phone-layout decision of 2026-12-06 (Q9, option A: photo above the location line on phones), made after STORY-001 found that the name did not fit beside the photo at 320 px. v0.7 records the owner's decision of 2026-12-06 to **remove the profile photo completely** (hero, every other part of the page, and print); the hero returns to the approved v0.3 layout. v0.8 records the owner-approved move of Selected Projects directly after the hero (Q11) and the owner-approved refined visual system, project-card design and anonymised titles (§12A, Q12–Q13, approved 2026-12-06). v0.9 applies the owner's instruction of 2026-12-06: cards use the CV project names and every CV point, the Q13 titles become one-line descriptions, and the preview panel gains a clearly decorative CSS motif. **v1.0 approved by the owner on 2026-12-06:** the colourful, animated "Midnight gradient" direction (§12B, Q15). Where §2, §5, §7, §8, §10 and §12A describe the earlier minimal look (light palette, no shadows, minimal motion, light-paper hero), §12B takes precedence. **v1.1 (approved by the owner on 2026-12-06, Q16–Q18):** the owner asked on 2026-12-06 to move to React + Vite + Tailwind CSS and for a more polished, interactive design; §12C describes it, with the technical structure in `ARCHITECTURE.md`. **v1.2 (approved by the owner on 2026-12-06, Q19–Q22):** the owner's brief for a premium, dashboard-inspired design with one accent colour, a full-screen hero and tasteful 3D depth; §12D, Q19–Q22.
- **Date:** 2026-12-06
- **Inputs:** `BRD.md` and `PRD.md` (v0.5 approved by the owner on 2026-12-06; v0.6 adds the owner's new role headline)
- **Change log:** v0.1 first proposal · v0.2 role headline "Full Stack Developer \| MERN Stack Developer \| Software Engineer" in the hero and Contact sections; the full CV summary moves into the hero; the availability question is closed (no statement) · v0.3 owner decisions Q1–Q8 recorded: Technical Document direction, About merged, system fonts, Copy Email, Print / Save as PDF, no typing animation, CV-supported technology labels only · v0.4 owner-approved profile photo in the hero; presentation options in §11.1 · v0.5 owner decision: the exact photo is an addition only, so v0.4's move of the "At a glance" panel into a strip is reverted and the v0.3 layout is restored; the photo is shown uncropped and unstyled; it is excluded from print · v0.6 owner decision Q9: on phones (<600 px) the photo moves to its own row above the location line, so the name keeps the full width; tablet and desktop unchanged · v0.7 owner decision Q10: profile photo removed completely; v0.4–v0.6 photo changes withdrawn; hero is the v0.3 layout again; §11.1 withdrawn · v0.8 Selected Projects moved directly after the hero (Q11, owner-approved); proposed visual refinement, dark Selected Projects band, project-card anatomy and anonymised working titles (§12A; Q12, Q13 pending) · v0.9 owner instruction: CV project names as card titles, Q13 titles as one-line descriptions, all CV points as bullets, decorative CSS motif in the preview (Q14); public release of names flagged in BRD §15.1 · v1.0 proposal: "Midnight gradient" direction with colour, gradients, hover effects, scroll reveal and reduced-motion support (§12B, Q15 pending); supersedes the "plain" constraints of §2, §7, §8 and §10 once approved · v1.1 proposal: React + Vite + Tailwind rebuild with the §12C "Midnight gradient, refined" design (Q16–Q18 pending) · v1.2: §12D "Navy and electric blue", dashboard-inspired with 3D depth (Q19–Q22 pending)
- **Method:** E2E `ui-ux-designer` (screen patterns, visual system), `ux-laws` (platform and accessibility rules), `ui-motion` (motion tokens), and `vector-illustration` (decision: no artwork).
- **Template:** `e2eengine-main/templates/DESIGN.md`

Content references (C3, P1, BR-R9, etc.) point to the content register in BRD §15.

---

## 1. Users and Goals

| User | Arrives from | First 10 seconds | Then |
|---|---|---|---|
| Recruiter (primary) | LinkedIn, an email or a job portal, usually on a phone | Name, title, years of experience, core stack | Email or LinkedIn |
| Hiring manager or engineer (primary) | A shared link, usually on a desktop | Same as the recruiter | Reads experience and projects, opens GitHub |

The design optimises for **the scan first and the read second**. Everything a recruiter needs to decide fits in the first screen. Everything a hiring manager needs to judge depth is one scroll away and never hidden behind tabs or carousels.

## 2. Visual Direction

### Recommended: A, "Technical document"

The site should feel like a well-kept engineering document: calm, precise and easy to scan. It is built from typography, alignment and a single accent colour, not from decoration.

- **Why it fits:** the owner is a full-stack engineer, and the readers are judging clarity and reliability. A disciplined layout shows those qualities directly. The site is also the owner's frontend work sample, so restraint and polish matter more than effects.
- **Signature:** dates, locations, stack names and section labels are set in a **monospace "metadata" style**, like annotations in code. Experience and projects hang off a thin vertical **rail** with the dates on the left. These two details give the site its identity without any imagery.
- **Continuity with the CV:** the accent is a deep blue, derived from the blue section headings of the owner's CV and darkened to pass contrast. Someone who has seen the CV will recognise the site as part of the same set.
- **Deliberately absent:**
  - gradients, glass effects or heavy shadows
  - stock imagery or decorative illustrations
  - carousels, auto-playing motion, or a skills "progress bar"

### Alternatives considered (not recommended)

| Direction | Description | Why not |
|---|---|---|
| B: Dark terminal | Dark background, all-monospace, command-line styling | A developer cliché. Less readable for long reading. Recruiters are not the audience it suits. Weak print output. |
| C: Warm editorial (the old site's style) | Off-white paper, serif display headings, teal accent, cards everywhere | Pleasant, but the CV is now blue, and the many cards and pills add visual noise (an anti-pattern in the design skill). A good source for the reuse list in §11. |

## 3. Information Architecture

### Section order

Ordered by recruiter priority:

```
Top bar (sticky): PN monogram · Projects · Experience · Skills · Education · Contact · [Email]
  1. Hero               location, name, role headline (C3), full CV summary, actions; right column: at-a-glance facts. No photo (Q10).
  2. Selected Projects  P1–P6 as project cards (§12A). Names pending disclosure review; titles per Q13. Moved here by the owner (Q11).
  3. Experience         Full Stack Engineer, Streakify Technologies, 2023–2026 (8 bullets)
  4. Skills             Frontend · Backend · Database · DevOps & Tools
  5. Education          BCA, Koshys Institute of Management Studies, 2020–2023, CGPA 9.4
                        Course: MERN Stack Development Course, Streakify.in (2023)
  6. Contact            name + role headline (C3), Email (with Copy), LinkedIn, GitHub. No availability statement.
Footer: © year Pushpalatha N · Print / Save as PDF · Back to top
```

### About merged into the hero (owner decision, 2026-12-06; PRD FR4 updated in v0.7)

**Merge "About" into the hero.**

- **The proposal:** the hero shows the role headline (C3) followed by the complete CV summary (C9), word for word. There is no separate About section.
- **Why:** the summary is only three sentences, and it is the context a recruiter needs right under the headline. A separate About section would leave the hero thin and push the summary below the fold. Dropping "About" also keeps the navigation at 5 items (Hick's law; the navigation-shell pattern caps it at 5).
- **Done:** PRD FR4 now reads "There is no separate About section. The hero shows the complete CV summary word for word". The CV wording is never changed.

### Role headline (C3)

The headline is your wording: **Full Stack Developer | MERN Stack Developer | Software Engineer**. It names the roles you work in. It does not claim current employment or availability (BRD BR-R10), so:

- It appears in the hero, directly under your name, and again at the top of the Contact section.
- Nothing nearby says "currently", "open to work", "available" or "hire me". The contact button reads "Email me", and the "At a glance" panel labels the Streakify role "Last role, 2023–2026".
- The eyebrow above your name shows only "KARNATAKA, INDIA". It no longer repeats a title, so the headline is the only role statement in the hero.
- The Experience section keeps the CV job title, "Full Stack Engineer" (C6). The headline describes roles; the job title records the position you held.
- **Accessibility:** the three roles are marked up as a list. The `|` separators are decorative (`aria-hidden`), so screen readers say "Full Stack Developer, MERN Stack Developer, Software Engineer" rather than reading out "vertical line".
- **Wrapping:** on desktop the headline sits on one line. On phones each role goes on its own line and the separators are hidden, so no line ever starts with a stray "|". The words never change.

## 4. Layout and Wireframes

The page uses a 12-column grid on desktop, a maximum content width of 1120 px, and a reading width of about 68 characters per line.

### Desktop, 1440 px (first screen)

This is the approved v0.3 layout. There is no photo (owner decision Q10, 2026-12-06).

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ [PN]        Projects  Experience  Skills  Education  Contact        [ Email ]│  sticky top bar
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  KARNATAKA, INDIA                                  ┌ AT A GLANCE ─────────┐  │  mono eyebrow
│                                                    │ EXPERIENCE  3 years  │  │
│  Pushpalatha N                                     │ LAST ROLE   Full     │  │  h1
│                                                    │   Stack Engineer,    │  │
│  Full Stack Developer | MERN Stack Developer |     │   Streakify Tech.,   │  │
│  Software Engineer                                 │   2023–2026          │  │
│                                                    │ CORE STACK  React,   │  │
│  Full-stack engineer with 3 years of experience    │   Node.js, Express,  │  │  CV summary,
│  in MERN application development, scalability,     │   MongoDB            │  │  complete (C9)
│  and maintenance. Strong expertise in React …      │ EDUCATION   BCA,     │  │
│  … deliver production-ready solutions.             │   CGPA 9.4           │  │
│                                                    └──────────────────────┘  │
│  [ Email me ]  [ LinkedIn ↗ ]  [ GitHub ↗ ]                                  │
│  ( Download CV: hidden, C18 )                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│  EXPERIENCE                                                                  │
│  2023–2026  │  Full Stack Engineer                                           │  rail
│  BANGALORE  │  Streakify Technologies Pvt Ltd                                │
│             │  • Developed and maintained 8+ enterprise-scale MERN …         │
```

On a wide screen the headline may fit on one line; the wireframe wraps it only because of its width.

Every "At a glance" value is a confirmed fact from BRD §15.3. "Core stack" quotes the four technologies named in the summary.

### Phone, 375 px (first screen)

This is the approved v0.3 order. There is no photo (owner decision Q10, 2026-12-06).

```
┌───────────────────────────────┐
│ [PN]                 [Email]  │  top bar
│ Projects Experience Skills  › │  scrollable link strip, current item marked
├───────────────────────────────┤
│ KARNATAKA, INDIA              │
│ Pushpalatha N                 │  name on one line, full width
│                               │
│ Full Stack Developer          │  role headline, one role per line,
│ MERN Stack Developer          │  separators hidden
│ Software Engineer             │
│                               │
│ [        Email me         ]   │  full-width, 48 px tall
│ [ LinkedIn ↗ ] [ GitHub ↗ ]   │
│                               │
│ Full-stack engineer with 3    │  CV summary
│ years of experience in MERN … │
│                               │
│ AT A GLANCE                   │
│ Experience   3 years          │
│ …                             │
└───────────────────────────────┘
```

### Contact section (all widths)

```
  CONTACT
  Pushpalatha N
  Full Stack Developer | MERN Stack Developer | Software Engineer

  pushpalatha6000@gmail.com   [ Copy ]
  [ LinkedIn ↗ ]  [ GitHub ↗ ]          ( Print / Save as PDF )
```

There is no availability or "open to work" line (BR-R10).

On a phone, the actions come **before** the summary and the "At a glance" panel, so contact is reachable without scrolling (AC2).

### Section layouts

| Section | Desktop (≥1024 px) | Tablet (600–1023 px) | Phone (<600 px) |
|---|---|---|---|
| Hero | Text (7 cols) + right column (4 cols): At-a-glance panel | Stacked, panel as 2-column facts | Stacked: actions, then panel |
| Experience | Rail: dates and location (3 cols) │ content (9 cols) | Same, narrower | Dates above the role; rail line on the left edge |
| Projects | 2-column grid | 2-column grid | 1 column |
| Skills | 4 columns, one per group | 2 × 2 | 1 column |
| Education | 2 columns: degree │ course | 2 columns | Stacked |
| Contact | Large email line + Copy; LinkedIn and GitHub beside it | Same | Stacked, full-width buttons |

## 5. Typography

**Fonts:** system font stacks. They need zero downloads, which keeps the page fast (NFR3) and avoids third-party requests (NFR8).

| Role | Stack |
|---|---|
| Sans (everything) | `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` |
| Mono (metadata only) | `ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace` |

**Decided (owner, 2026-12-06):** built-in system fonts only. No web fonts, self-hosted or remote (PRD NFR9). Text renders in each device's own interface font (San Francisco on Apple devices, Segoe UI on Windows, Roboto on Android). The layout is tested across these.

### Type scale

Base 16 px on phones and 17 px on desktop, with a ratio of about 1.25. Sizes are fluid, using `clamp()`.

| Token | Size | Weight / line height | Use |
|---|---|---|---|
| `display` | clamp(2.5rem, 6vw, 4rem) | 700 / 1.05, tracking −0.02em | Name (the only `h1`) |
| `lead` | clamp(1.125rem, 2.2vw, 1.375rem) | 500 / 1.5 | Role headline (C3) |
| `h2` | clamp(1.5rem, 3vw, 2rem) | 650 / 1.2 | Section titles |
| `h3` | 1.1875rem | 600 / 1.35 | Role, project name |
| `body` | 1rem | 400 / 1.65 | Paragraphs, bullets |
| `small` | 0.875rem | 400 / 1.5 | Footer, helper text |
| `meta` (mono) | 0.8125rem | 500 / 1.4, uppercase, tracking 0.06em | Eyebrow, dates, locations, group labels |

Metrics from the CV (for example **30–40%**, **~35%**, **8+**) are set in body weight 600. That makes them easy to scan, and they stay exactly as written (BR-R5).

## 6. Components

### 6.1 Inventory

| Component | Variants and notes |
|---|---|
| Top bar | Sticky; monogram (links to top); 5 section links; Email button. Current section marked with `aria-current` plus an underline (not colour alone). |
| Link strip (phone) | Horizontally scrollable section links with a fade at the right edge. The current link scrolls into view. **No hamburger menu.** |
| Button | `primary` (accent fill, white text), `secondary` (outline), `text`. Minimum height 44 px (48 px on phones). External buttons carry ↗ plus visually hidden text "(opens in a new tab)". |
| At-a-glance panel | Definition list (`dl`), with mono labels and sans values. |
| Rail item | Used for experience: date and location column │ role, company and bullets. |
| Project card | Name, period (mono), bullets, technology labels (mono, plain text, only those in BRD §15.1's label column; "MERN" is not expanded), optional link. Border and radius only, no shadow. **Placeholder variant** in §6.3. |
| Skill group | Mono label + plain list. **Not pills:** the old site's tag clouds were visually noisy. |
| Copy-email control | Button next to the email address. On success it shows "Copied" for 2 s and announces it through `aria-live="polite"`. If copying fails, the address is selected for manual copy. Hidden when JavaScript is off; the `mailto:` link still works. |
| Footer | © year, Print / Save as PDF, Back to top. |

### 6.2 External links

LinkedIn and GitHub use exactly the URLs in PRD FR9. They open in a new tab with `rel="noopener noreferrer"` and carry the ↗ glyph plus hidden text. No social widgets, embeds or icon fonts are used; the icons are inline SVG.

### 6.3 Placeholders for unresolved content

Placeholders exist only in the local preview build. **A published build removes every placeholder** (FR8, FR11). Placeholders never show a pending project's name, period or details.

| Unresolved item | Placeholder in local preview | Published build |
|---|---|---|
| P1–P6 name not yet cleared | Full project card (§12A) under its owner-approved anonymised title (Q13), with the note "Name pending disclosure review". Until Q13 is approved, the working titles are shown and marked "proposed". | Card shown only with an owner-approved title (real name or anonymised). A project the owner omits is removed. If none remain, the section and its nav link are removed. |
| Project URL TBD | No link shown; small note "Link: TBD" | No link |
| Course URL (C12) | Plain text, note "Link: TBD" | Plain text |
| Download CV (C18) | Disabled-looking slot: "Download CV: waiting for phone-free PDF" | Button absent |

Placeholder colours: text `#5B616B` on `#F2F2EE` (5.56:1) with a dashed `#8A9099` border.

### 6.4 States

| State | Behaviour |
|---|---|
| No JavaScript | All content visible. Navigation still works through anchor links. The Copy button and reveal animation are absent (NFR7). |
| Copy succeeded / failed | "Copied" announced / address text selected with the hint "Press Ctrl/Cmd+C" |
| No approved projects | Projects section and its nav link omitted |
| CV not available | Download button absent (no dead button) |
| Print | See §9 |
| Hover / focus / active | Every interactive element has all three. Focus ring: 2 px accent outline, 3 px offset, never removed. |

Loading, empty-search, error-from-server and permission states don't apply: the site is a static page with no data fetching.

## 7. Colour Palette (v0.3 light palette; **superseded on screen by §12B** since v1.0, still the basis for print)

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#FAFAF7` | Page background (a very slight warm paper tone) |
| `--surface` | `#FFFFFF` | Panel and card backgrounds |
| `--ink` | `#14161A` | Name, headings |
| `--text` | `#2E3239` | Body text |
| `--muted` | `#5B616B` | Metadata, secondary text |
| `--line` | `#E3E4E0` | Dividers, card borders (decorative) |
| `--line-strong` | `#8A9099` | Outline buttons, placeholder borders (interface components) |
| `--accent` | `#0A5BA8` | Links, primary button, focus ring, rail marker |
| `--accent-strong` | `#08467F` | Hover and active state of the accent |
| `--accent-soft` | `#E8F1FA` | Current nav item background, subtle highlights |

Only one accent is used. No colour carries meaning on its own: links are also underlined, and the current nav item is also underlined.

### Contrast checks

Computed with the WCAG 2 relative-luminance formula on 2026-12-06:

| Pair | Ratio | Requirement | Result |
|---|---|---|---|
| ink on bg | 17.32:1 | 4.5:1 | Pass |
| text on bg | 12.31:1 | 4.5:1 | Pass |
| muted on bg | 5.96:1 | 4.5:1 | Pass |
| muted on surface | 6.24:1 | 4.5:1 | Pass |
| accent on bg (links) | 6.53:1 | 4.5:1 | Pass |
| accent on accent-soft | 5.98:1 | 4.5:1 | Pass |
| white on accent (primary button) | 6.83:1 | 4.5:1 | Pass |
| white on accent-strong (button hover) | 9.58:1 | 4.5:1 | Pass |
| accent focus ring on surface | 6.83:1 | 3:1 | Pass |
| line-strong on bg (component borders) | 3.08:1 | 3:1 | Pass |
| placeholder text on placeholder bg | 5.56:1 | 4.5:1 | Pass |

`--line` (1.22:1) is decorative only and is never the sole boundary of a control.

## 8. Spacing, Radius, Elevation

| Scale | Values |
|---|---|
| Spacing (4 px base) | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 px |
| Section padding (vertical) | 64 px on phone · 96 px on desktop |
| Container padding (horizontal) | 20 px phone · 32 px tablet · 48 px desktop |
| Radius | 6 px (buttons, inputs) · 10 px (panel, cards) · 999 px (none; no pills) |
| Elevation | None. Separation comes from borders and spacing. The sticky top bar gets a 1 px bottom border once the page has scrolled. |

## 9. Print / Save as PDF (owner decision, 2026-12-06: keep)

### How a visitor uses it

- **Trigger:** a text button "Print / Save as PDF" in the footer and next to the Contact links. Pressing Ctrl/Cmd+P gives the same result. The browser's own print dialog opens, where the visitor picks a printer or "Save as PDF". There's no custom dialog and no library.
- **Purpose:** a hiring manager can file or share a clean printout of the page. **It does not replace the CV download.** The official CV remains the PDF you supply (C18).

### How the printed page looks

A print stylesheet (`@media print`, `@page { size: A4; margin: 14mm; }`) changes the layout:

| On screen | In print |
|---|---|
| Sticky top bar, link strip, buttons, Copy control, footer links | Hidden |
| Colours and backgrounds | Black text on white. Accent only on section rules, so it prints well in greyscale. |
| Hero and At-a-glance panel | Compact header: name, role headline (C3), CV summary, a single line with email · LinkedIn URL · GitHub URL. **No phone number** (BR-R6). |
| Links | URL printed in brackets after the link text, for example "LinkedIn (linkedin.com/in/pushpalatha-n-909841450)" |
| Experience rail | Kept, at 10.5 pt body text |
| Projects | Only approved projects; cards never split across pages (`break-inside: avoid`). Placeholders never print. |
| Skills | 2 columns |
| Reveal animation | Disabled; everything is visible |

- **Length target:** at most 2 A4 pages. The approved content currently fills about 1.3 pages of the CV.
- **Verification (PRD AC12):** Chrome print preview at A4 shows all published content, no navigation or buttons, visible URLs, and no phone number.

## 10. Motion

**Since v1.0 (Q15):** §12B adds card lifts, gradient-border fades, preview-shape drift and a staggered scroll reveal. The reduced-motion rules below still apply to all of it.

Motion is minimal: it confirms actions and eases sections in, nothing more. It uses the tokens from E2E `ui-motion`: `fast` 120 ms, `base` 220 ms; easings `ease-out` `cubic-bezier(0,0,0.2,1)` and `ease-in-out` `cubic-bezier(0.4,0,0.2,1)`.

| Interaction | Trigger | What moves | Duration | Easing | Reduced motion |
|---|---|---|---|---|---|
| Button and link hover/press | Pointer over / press | Background and colour; press: translateY 0 → 1 px | `fast` | `ease-out` | Colour change only, no movement |
| Section reveal | Section enters the viewport (once) | opacity 0 → 1, translateY 8 px → 0 | `base` | `ease-out` | Content shown immediately, no animation |
| In-page navigation | Click a nav link | Page scroll | Browser smooth scroll | — | Instant jump (`scroll-behavior: auto`) |
| Current nav item | Scrolling into a new section | Underline and background colour | `fast` | `ease-in-out` | Instant change |
| Copy email feedback | Copy succeeds | Label "Copy" → "Copied", opacity cross-fade | `base` | `ease-out` | Instant label swap |

The reveal only runs if JavaScript has added a `js` class to the page. Without JavaScript, nothing starts hidden.

There's no parallax, no looping animation, and no typing (text-writing) effect (owner decision, 2026-12-06).

## 11. Illustrations and Imagery

**Decision (`vector-illustration` skill):** no artwork. The content is text and facts, and illustrations would be decoration (an anti-pattern). The old site's abstract project mock-ups are not carried over. The "PN" monogram in the top bar uses text only. There is no photo on the page (owner decision Q10, 2026-12-06; §11.1).

| Asset | Used on | Source | Notes |
|---|---|---|---|
| PN monogram | Top bar, favicon | original (text, inline SVG favicon) | Ink square, white letters |
| ↗ external-link glyph, LinkedIn and GitHub icons | Buttons, Contact | original inline SVG | Simple outline marks, `aria-hidden` |

### 11.1 Profile photo: withdrawn (owner decision Q10, 2026-12-06)

The owner asked for the profile photo to be removed completely: it is not shown in the hero, anywhere else on the page, or in print. The v0.4–v0.6 photo designs (placement, sizes, phone option A) are withdrawn. The file is no longer in `site/`, so it cannot be deployed. Any future use of a photo needs a new owner decision.

### What we reuse from the old site (`../portfolio/`)

Following research-first reuse, these patterns from the old site are carried over:

- the skip link
- the active-section highlight in the navigation (IntersectionObserver)
- the scroll reveal (gaining a reduced-motion path)
- the print-stylesheet approach
- the system-font performance approach

The tabbed project switcher is **not** reused. It hides content from scanners and from print.

## 12. Accessibility

- **Landmarks:** `header` (nav), `main`, one `section` per area with an `h2`, `footer`. One `h1` (the name). Page language is `en`.
- **Focus order:** skip link → top bar → hero actions → sections in reading order → footer. The skip link becomes visible on focus.
- **Targets:** at least 44 × 44 px, and 48 px for full-width buttons on phones, with at least 8 px between targets.
- **External links:** visible ↗ plus hidden "(opens in a new tab)".
- **Live region:** the Copy feedback is announced politely.
- **Reduced motion:** see §10. Everything works with no motion at all.
- **Zoom:** usable at 200% zoom and at 320 px width with no horizontal scroll (NFR2).
- **Colour:** contrast as in §7; meaning never carried by colour alone.

## 12A. Visual Refinement and Selected Projects (v0.8, **approved by the owner on 2026-12-06**)

**Why:** the owner found the v0.3 build too plain ("plain text on a white background"). This refinement keeps the Technical Document direction, the system fonts, the approved content and the hero layout. It adds structure and one strong focal point: the Selected Projects section. It is not a redesign of the hero.

**Mock-up** (a throwaway preview, not site code): `design-review/v0.8/mockup-1440.png`, `mockup-768.png`, `mockup-375.png`.

### Styling, in brief

| Element | v0.8 proposal |
|---|---|
| Section header | One pattern for every section: a monospace index rule ("02 · SELECTED PROJECTS" followed by a hairline to the right edge), a large `h2` (32–48 px, weight 700, tight tracking) and a monospace meta line built only from facts (for Projects: "6 projects · 2023 – 2026"). |
| Section dividers | The index rule is the divider. Sections alternate paper background and, for Projects only, a dark band, so the page reads as distinct chapters. |
| Hero | Layout, content and order unchanged. Two small touches: a faint drafting grid behind the hero that fades out downwards, and a 3 px accent top edge on the "At a glance" panel. |
| Type hierarchy | Display name 40–64 px · section `h2` 32–48 px · card `h3` 21 px · body 16–17 px · monospace metadata 13 px. |
| Colour | The light palette (§7) is unchanged. One dark band is added for Selected Projects (tokens below). The accent stays the single blue, lightened only on dark. |
| Shadows | Still none. Depth comes from the band, borders and spacing. |

**Dark band tokens (contrast checked, WCAG AA):**

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--band` | `#111418` | Projects section background | — |
| `--band-surface` | `#181C22` | Card body | — |
| `--band-line` | `#2A3038` | Card borders, rules (decorative) | — |
| `--band-text` | `#E9ECF0` | Body text on cards | 14.4:1 on surface |
| `--band-muted` | `#A7B0BC` | Bullets, metadata | 7.8:1 on surface |
| `--band-accent` | `#7DB9F5` | Numbers, labels, figures, hover border | 8.3:1 on surface, 9.2:1 on preview panel |
| (white) | `#FFFFFF` | Card titles, section title | 17.1:1 on surface |

### Project-card layout

```
┌──────────────────────────────────────────┐
│ PROJECT 01                  2023–2024 ◜◝ │  ┐ preview area: drafting grid,
│                                      ◟ ◞ │  │ large mono number, period, labels,
│ 01                                ○──○   │  │ and a decorative motif (rings and
│                                          │  │ dotted arcs, same for every card,
│ [MERN] [MongoDB] [React]                 │  ┘ only rotated); aria-hidden
├──────────────────────────────────────────┤
│ Kolar Nirmithi Kendra                    │  h3: CV project name
│ Full-stack MERN application              │  one-line description (mono-free, muted)
│  • Developed full-stack MERN application,│  every CV point, word for word,
│    improving operational efficiency by   │  figures in the accent colour
│    ~35%.                                 │
│  • Enhanced MongoDB queries, …           │
│  • Strengthened frontend performance …   │
│ [ View project ↗ ]                       │  only if the owner supplies a URL (none yet)
└──────────────────────────────────────────┘
```

- **Grid:** 2 columns on tablet and desktop, 1 on phones; all six visible at once, in CV order; no tabs or carousel.
- **Preview area:** a typographic spec panel, not a picture. It shows only facts already on the card (number, period, labels) plus one clearly decorative motif: concentric outline rings and a dotted arc in the accent colour, identical on every card except for its rotation, hidden from screen readers and from print. It depicts nothing (no interface, screen or architecture), so it adds no claims and cannot be mistaken for a product screenshot. If the owner supplies a real screenshot, it replaces the panel in the same 16:7 frame, with alt text the owner approves. No illustrations, mock-ups or stock images.
- **Labels:** exactly BRD §15.1's label column. A project with none (P4) shows no label row (the mock-up's "No stack named in CV" chip is dropped).
- **Text:** the CV project name as the title, the one-line description (BRD §15.1) below it, then every CV point as a bullet, word for word, using the spelling of the printed CV (the PDF text layer drops "fi"/"fl"). Figures such as "~35%" are highlighted, not reworded; the "~" is read to screen readers as "approximately".
- **Links:** none until the owner supplies URLs.
- **Hover/focus:** cards are not links, so hover only changes the border to `--band-accent` and lifts the card 2 px (`base`, `ease-out`; no movement under reduced motion). Links and buttons keep the 2 px focus ring, in `--band-accent` on the dark band.
- **Print:** the band prints as black on white. The preview panel's grid and large number are hidden, but the period and labels still print as plain text, so no fact is lost. Cards are not split across pages.

### One-line descriptions (were the Q13 anonymised titles; since v0.9 shown under the CV name)

| ID | Working title | Taken from (S1) |
|---|---|---|
| P1 | Full-stack MERN application | "Developed full-stack MERN application, …" |
| P2 | AI-driven exam prep platform | "Delivered AI-driven exam prep platform …" |
| P3 | Production-grade MERN application | "Developed a production-grade MERN application …" |
| P4 | Live company product | "Developed core modules for a live company product …" |
| P5 | Admin dashboard | "Developed an admin dashboard using React and Node.js." |
| P6 | Public website and admin dashboard | "… MERN application with public website and admin dashboard." |

Public release of each CV project name is flagged in BRD §15.1 and needs the owner's confirmation.

## 12B. "Midnight gradient" direction (v1.0, **approved by the owner on 2026-12-06**; takes precedence over the earlier minimal rules)

**Why:** on 2026-12-06 the owner asked for a significantly more engaging design and explicitly approved colour, gradients, animation, transitions and hover effects; the earlier minimal look is not a requirement. Content, CV wording, the section order, the system fonts and the absence of a photo stay as decided.

**Mock-up** (throwaway, not site code): `design-review/v1.0/proposal-1440.png`, `proposal-375.png`; open `proposal-mockup.html` in a browser to try the hover states.

| Area | Proposal |
|---|---|
| Base | The whole site on deep midnight `#0B0F1A`, with two soft ambient glows (indigo top right, cyan left) and a faint gradient wash behind sections. Print stays black on white. |
| Accent | Signature gradient indigo `#8B93FF` → cyan `#5EE1F0`, used for the PN mark, the primary button, the nav underline, the "N" in the name, section rules and bullet markers. Amber `#FFC56B` is reserved for the CV figures (~35%, ~40%, ~40–60%). |
| Text | White headings; body `#E6E9F2` (14.6:1 on cards); muted `#9AA4B8` (7.1:1); dim labels `#7C879C` (4.9:1). All pairs meet WCAG AA. |
| Typography | Same system fonts. Name 36–76 px (36 px keeps "Pushpalatha N" on one line at 320 px), weight 800, tight tracking. Section `h2` 36–56 px, weight 800. Card title 22 px, weight 700. Body 15.5–17 px. Monospace for labels, dates and indices. |
| Spacing | 96 px between sections on desktop, 48 px between a section header and its content, 28 px card padding, 12–20 px radii. |
| Hero | Same content and layout: location with a cyan status dot, name, roles separated by an indigo "/", the full summary, Email / LinkedIn / GitHub buttons (STORY-002), and the "At a glance" panel as a frosted card with a gradient edge. |
| Navigation | Sticky bar with a gradient PN mark. Links get a gradient underline that slides in on hover and marks the current section. |
| Buttons | Primary: gradient fill with a soft glow, lifts 2 px on hover. Secondary: outline that tints indigo on hover; the ↗ nudges diagonally. |
| Project cards | See below. |
| Scroll reveal | Sections and cards fade in and rise 16 px once as they enter view (≈450 ms, cards staggered 60 ms). Only runs when JavaScript has run; nothing starts hidden without it. |
| Reduced motion | With `prefers-reduced-motion: reduce`: no reveal (content shown immediately), no lifts, no shape movement; only colour and border changes remain. |
| Not used | Typing effects, parallax scrolling, looping or autoplay animation, cursor effects, sound, fake screenshots. |

**Representative project card**

```
┌─────────────────────────────────────────────┐
│ PROJECT 01                       2023–2024  │  ┐ colourful preview, 200 px tall:
│            ◌                                │  │ project-themed gradient mesh, fading grid,
│                                    ╭──      │  │ gradient ring, dashed circle and a glowing dot
│ 01                             •  │         │  ┘ (abstract shapes only; aria-hidden)
├─────────────────────────────────────────────┤
│ (MERN) (MongoDB) (React)                    │  pill labels tinted with the card's theme
│ Kolar Nirmithi Kendra                       │  CV project name
│ Full-stack MERN application                 │  one-line description
│ ▪ Developed full-stack MERN application,    │  every CV point, word for word;
│   improving operational efficiency by ~35%. │  figures in amber
│ ▪ Enhanced MongoDB queries, …               │
│ ▪ Strengthened frontend performance …       │
└─────────────────────────────────────────────┘
```

- **Per-project theme:** each of the six cards gets its own gradient pair (01 indigo→cyan, 02 violet→pink, 03 green→cyan, 04 amber→coral, 05 blue→indigo, 06 cyan→green), used for the preview, the label tint, the bullet markers and the hover glow.
- **Hover:** the card lifts 6 px, a gradient border fades in, a coloured glow appears beneath, and the preview shapes rotate and drift slightly (350–600 ms, eased). Under reduced motion only the border appears.
- **Preview rule:** abstract shapes only; nothing resembles an interface, screen, chart or logo. A real screenshot replaces the preview only if the owner supplies one.
- **Content:** unchanged from v0.9: CV project name, period, supported labels, one-line description, every CV point. P4 has no labels. No links until URLs are supplied.

## 12C. "Midnight gradient, refined" for the React build (v1.1, **approved by the owner on 2026-12-06**)

**Why:** on 2026-12-06 the owner asked to rebuild in React + Vite + Tailwind CSS and for a cleaner, more polished, more interactive portfolio: purposeful motion, hover effects on cards, buttons, links and navigation, smooth navigation and section transitions, without clutter or flashiness. §12B's palette and card concept are kept as the base and refined; nothing factual changes.

### What stays

No photo anywhere · Selected Projects directly after the hero · CV wording, names, periods, labels exactly as in BRD §15 · dark "midnight" base with the indigo → cyan accent · amber for CV figures · print in black on white · WCAG AA contrast · `prefers-reduced-motion` respected · no typing effect, parallax, autoplay loops beyond one ambient backdrop, cursor trails or sound.

### Design tokens (Tailwind v4 `@theme`, in `web/src/styles/index.css`)

| Token | Value | Use |
|---|---|---|
| `--color-ink-950` | `#0B0F1A` | Page background |
| `--color-ink-900` | `#121826` | Cards, panels |
| `--color-ink-800` | `#1A2234` | Raised surfaces, nav on scroll |
| `--color-line` | `rgb(255 255 255 / 0.08)` | Borders |
| `--color-fg` / `--color-fg-muted` / `--color-fg-dim` | `#E6E9F2` / `#9AA4B8` / `#7C879C` | Text (14.6 / 7.1 / 4.9 : 1 on cards) |
| `--color-indigo` · `--color-cyan` · `--color-amber` | `#8B93FF` · `#5EE1F0` · `#FFC56B` | Accent pair · CV figures |
| Project themes | 01 indigo→cyan · 02 violet→pink · 03 green→cyan · 04 amber→coral · 05 blue→indigo · 06 cyan→green | Previews, tag tint, bullets, hover glow |
| Radius | 10 / 14 / 20 px | Buttons / chips & panels / cards |
| Motion | 150 ms (press), 250 ms (hover), 450 ms (reveal), 600 ms (shape drift); ease `cubic-bezier(0.2, 0.7, 0.2, 1)` | All transitions |

### Typography (Q17)

- **Recommended:** self-hosted **Inter Variable** (headings and body) and **JetBrains Mono Variable** (labels, dates, indices), bundled with the site, so there are still no third-party requests. Gives sharper, more distinctive hierarchy than system fonts. Needs the owner to relax PRD NFR9 (system fonts only); adds about 60–90 KB of font files (Latin subset).
- **Alternative:** keep the built-in system fonts (no change to NFR9).
- Scale: name 40–80 px / 800 · section titles 36–56 px / 800 · card titles 22 px / 700 · body 16–17 px · labels 12–13 px mono, wide tracking.

### Page, section by section

| Area | Design |
|---|---|
| **Navigation** (STORY-007) | Sticky bar; transparent at the top, frosted (`ink-800`, blur) with a hairline border once scrolled. Gradient "PN" mark. Links: Projects · Experience · Skills · Education · Contact; the current section has a soft pill behind it that **slides** between links (Motion shared layout). A 2 px gradient **scroll-progress line** at the very top. Phone: a horizontally scrollable link row, no hamburger. |
| **Hero** (STORY-001) | Same content and order (location, name, role headline, full summary, "At a glance"), no photo. Behind it a slow **ambient gradient mesh** (indigo/cyan blobs drifting over ~20 s; static under reduced motion). On first load the eyebrow, name, roles, summary and panel **enter in sequence** (fade + 12 px rise, 60 ms apart, ~600 ms total). The "N" in the name carries the accent gradient. Hero actions (STORY-002) sit under the summary. |
| **Hero highlights (Q18, approved)** | A row of three small stat chips under the summary, using only CV facts: "3 years" · "8+ enterprise-scale MERN applications" · "30–40% faster responses" (from "improving response times by 30–40%"). |
| **Section transitions** | Each section's header and content **reveal once** on scroll (fade + 16 px rise, 450 ms; cards staggered 60 ms). A soft gradient fade separates hero and projects instead of a hard edge. In-page links **smooth-scroll** with an offset for the sticky bar. |
| **Selected Projects** (STORY-004) | 2-column grid (1 on phones), all six visible. Card = colourful preview (theme gradient mesh, fading grid, ring, dashed circle, glowing dot, large number, period pill) + body (tags, CV name, description, every CV point with gradient bullets, figures in amber). |
| **Card hover** | Lift 6 px; gradient border fades in; a soft **spotlight** follows the pointer across the card (desktop only); preview shapes drift and rotate slightly; preview gradient brightens. Keyboard focus on a card's heading link (when URLs exist) shows the same border. Reduced motion: border only. Touch: no hover effects. |
| **Buttons** (STORY-002) | Primary: gradient fill, a light **sheen** sweeps across on hover, press scales to 0.98. Secondary: outline that tints indigo; the ↗ arrow nudges diagonally. Copy Email: icon morphs to a check with a "Copied" announcement. |
| **Links** | Underline grows from the left on hover; cyan focus ring on everything focusable. |
| **Experience · Skills · Education · Contact** (later stories) | Same system: Experience on a vertical gradient timeline rail; Skills as grouped chips that tint on hover; Education as two cards; Contact as a gradient-edged panel with the email, Copy and the two profile buttons. Each gets its own story review. |
| **Print** (STORY-008) | White page, black text, no backgrounds, animations, previews, nav or buttons; URLs printed; at most 2 A4 pages. |

### Motion budget

One ambient animation on the whole page (the hero mesh). Everything else moves only in response to the visitor (scroll into view once, hover, press, navigation). Nothing loops on cards. Under `prefers-reduced-motion: reduce`: no mesh drift, no entrance sequence, no reveal (content shown at once), no lifts, spotlight or shape drift, instant scrolling; colour and border changes remain.

### Representative project card (React)

```
<ProjectCard project={projects[0]} />      // Kolar Nirmithi Kendra, theme 01

┌───────────────────────────────────────────────┐
│ (PROJECT 01)                    (2023–2024)   │ ┐ <ProjectPreview>: aria-hidden shapes,
│        ◌                                      │ │ theme gradient mesh + fading grid,
│                                   ╭──         │ │ hover: shapes drift, mesh brightens
│ 01                            •  │            │ ┘
├───────────────────────────────────────────────┤
│ (MERN) (MongoDB) (React)                      │ <TechTags> (from BRD §15.1)
│ Kolar Nirmithi Kendra                         │ h3, CV name
│ Full-stack MERN application                   │ one-line description
│ ▪ Developed full-stack MERN application,      │ CV points; <Figure value="35%"/> renders
│   improving operational efficiency by ~35%.   │ "~35%" in amber, read as "approximately 35%"
│ ▪ Enhanced MongoDB queries, … ~40%.           │
│ ▪ Strengthened frontend performance …         │
└───────────────────────────────────────────────┘
   hover: lift, gradient border, pointer spotlight, glow in theme colour
```

The v1.0 static build (`evidence/STORY-004/full-page-1440.png`) shows the base look this refines; a React mock-up is produced in STORY-012 for approval before the section stories are rebuilt.

## 12D. "Navy and electric blue", dashboard-inspired with 3D depth (v1.2, **approved by the owner on 2026-12-06**)

**Why:** on 2026-12-06, before approving STORY-013, the owner asked for a more premium, professional portfolio: dashboard-inspired, a restrained palette with one primary accent, a full-screen hero, tasteful 3D depth, a restrained 3D tilt on project cards, and polished Experience, Skills, Education and Contact sections. The owner approved the brief and then this plan and the concept mock-up (2026-12-06). Therefore §12D replaces §12C's palette, hero and card visuals; §12C's structure, tokens approach, motion durations and accessibility rules stay.

**Concept mock-up** (throwaway, not site code): `design-review/v1.2/proposal-1440.png` (full-screen hero), `proposal-cards-hover-1440.png` (two cards, the first one hovered and tilted), `proposal-375.png`, `proposal-card-375.png`; open `proposal-mockup.html` in a browser to try the parallax and tilt.

### What stays

No photo anywhere · Selected Projects directly after the hero · CV wording, names, periods, labels and points exactly as in BRD §15 · Inter + JetBrains Mono, self-hosted (Q17) · Q18 highlights wording · the "|" role separators · WCAG AA · `prefers-reduced-motion` · prerendered, readable without JavaScript · print in black on white · no fake screenshots, URLs, features, metrics or technologies.

### Palette (Q19): one accent

| Token | Value | Use | Contrast |
|---|---|---|---|
| `ink-950` | `#070B14` | Page background (deep navy) | — |
| `ink-900` | `#0B1220` | Cards, panels | — |
| `ink-800` | `#0F1729` | Raised surfaces, preview panels | — |
| `line` / `line-strong` | slate at 12% / 22% | Hairlines, panel edges, blueprint grid | — |
| `fg` / `muted` / `dim` | `#E6EAF2` / `#94A3B8` / `#7C8AA3` | Text | 14.8 / 7.0 / 5.1 : 1 on `ink-800` (worst surface) |
| `accent` | `#4C8DFF` (electric blue) | Primary button, "N", markers, borders, glow, 3D objects | 5.6 : 1 on `ink-800`; navy text on it 6.2 : 1 |
| `accent-text` | `#7DB3FF` (lighter tint of the same blue) | Small accent text, CV figures (~35%), index labels | 8.3 : 1 on `ink-800` |

Removed from §12C: the six project colour themes, amber figures, the indigo→cyan gradient. Projects are told apart by **composition**, not colour. Tints and transparencies of the one blue are allowed; no second hue.

### Layout and typography

- Container up to 1280 px; gutters 20 / 32 / 56 px. Desktop sections 96–128 px apart.
- A faint **blueprint grid** (56 px, fading out) behind the hero and section headers gives the "dashboard" feel; panels use hairline edges, mono labels and tabular, aligned data, never decoration for its own sake.
- Name 40–96 px / 800, tight tracking (one line at 320 px). Section titles 36–56 px / 800. Card titles 22 px / 700. Body 16–17 px. Labels 11–12 px mono, wide tracking.

### Hero (Q20, Q22): full screen on desktop

- **≥1024 px:** at least the full viewport height (`100svh`). Left (≈57%): location, name, role headline, the full summary, then the actions (Email me · LinkedIn ↗ · GitHub ↗, STORY-002). Right (≈43%): the **3D hero object**. Bottom, full width: **"At a glance" as a dashboard strip** of four cells (Experience · Last role · Core stack · Education; the same approved facts) and a small "Selected projects ↓" cue.
- **3D hero object:** an abstract stack of three translucent blue planes with a blueprint grid, floating one above another, with glowing nodes at the corners. It suggests layers of a full stack without labels, logos or interface. Pure CSS 3D transforms (no WebGL, no new dependency, about a dozen elements). It turns very slowly (one turn in about 48 s) and tilts gently towards the pointer (±5°, fine pointers only).
- **Floating details:** the three Q18 highlights float around the object as small glass tiles at different depths, bobbing a few pixels. In the reading order they follow the summary; screen readers hear them once, as a list.
- **Phones and tablets (<1024 px):** natural height. The object shrinks to a small accent at the top right, with no pointer tilt. The highlights become a row of chips under the summary. Order: location › name › roles › actions › summary › highlights › At a glance (actions moved up so they are in the first screen, per §4 and STORY-002 AC1; approved by the owner with STORY-002 on 2026-12-06).
- Entrance on first load: eyebrow, name, roles, summary, actions, then the object and strip (fade + 12 px rise, 60 ms apart).

### Project cards (Q21)

- Same layout for all six: a large preview panel (260 px) on top, then labels, CV name, description and every CV point. 2 columns from 640 px, 1 on phones. Figures in `accent-text`, bold, read as "approximately".
- **Preview:** navy panel, a perspective "floor" grid, a soft blue glow, the "Project 0N" and period pills, the large number, and **one abstract 3D composition per project**, all in the one blue:
  - P1: three stacked isometric tiles with a glowing block
  - P2: tilted orbit rings with nodes around a glowing core
  - P3: a cluster of floating wireframe cubes
  - P4: an isometric lattice of hexagonal prisms
  - P5: nested square frames rotated in depth
  - P6: a wave of dots receding in perspective

  Rule kept from §12B: nothing resembles an interface, screen, chart or logo. A real screenshot replaces the preview only if the owner supplies one.
- **Hover (fine pointer, motion allowed):** the card tilts towards the pointer by at most 4° (perspective 1100 px), its composition lifts towards the viewer (translateZ ≈ 40 px), the edge turns accent blue and a soft blue glow appears below. Pointer leaves: it eases back (450 ms).
- **Keyboard, touch and reduced motion:** no tilt or lift; the edge colour change only.

### Other sections (STORY-003, 005, 006, 002)

| Section | Design |
|---|---|
| **Experience** | One wide panel. Left column: "Full Stack Engineer", Streakify Technologies Pvt Ltd, Bangalore, Karnataka, IN, and 2023–2026 as a mono pill. Right: the 8 CV bullets on a vertical blue timeline rail with small nodes; "8+" and "30–40%" in `accent-text`. |
| **Skills** | Four panels in a grid (Frontend · Backend · Database · DevOps & Tools; 2×2 on tablet, 4 across on desktop), each with a mono heading, a thin accent line and the S1 skills as outline chips that tint blue on hover. No proficiency bars or percentages. |
| **Education** | Two panels: the BCA (Koshys Institute of Management Studies, 2020–2023) with "CGPA 9.4" shown as a large figure; and the course (MERN Stack Development Course, Streakify.in, 2023), plain text until a URL is supplied. |
| **Contact** | A full-width panel over a faint perspective grid: name, role headline, the email large with Copy (icon morphs to a check), LinkedIn ↗ and GitHub ↗ buttons. No availability statement. |
| **Navigation** (STORY-007) | As §12C (sticky, frosted on scroll, sliding pill, progress line), recoloured to the single accent. |

### Motion and performance budget

- **Continuous motion:** only the hero object's slow turn and the highlights' gentle bob, and only while the hero is on screen and the tab is visible (paused otherwise). Nothing loops anywhere else.
- **On interaction only:** entrance once, scroll reveal once (fade + 16 px rise, 450 ms, cards 60 ms apart), card tilt and lift, button press (0.98), link underlines, nav pill.
- **Lightweight:** CSS transforms and opacity only (GPU-composited), no WebGL or canvas, no new dependencies, no scroll-linked JavaScript. Pointer handlers write two CSS variables per frame at most. Target: Lighthouse mobile performance ≥ 90 (PRD NFR3).
- **`prefers-reduced-motion: reduce`:** the object is static, no bob, tilt, lift, parallax, entrance or reveal; everything visible at once; colour and edge changes remain.

### Print

Unchanged in principle: white page, black text; the 3D object, previews' compositions, grid, glow, nav and buttons hidden; periods, labels and figures printed in black; at most 2 A4 pages (STORY-008).

## 13. Owner Decisions (2026-12-06)

| ID | Topic | Decision |
|---|---|---|
| Q1 | Visual direction | **Decided:** Technical Document (Direction A) |
| Q2 | About section | **Decided:** merged into the hero; CV wording unchanged (PRD FR4) |
| Q3 | Fonts | **Decided:** built-in system fonts (PRD NFR9) |
| Q4 | Availability statement | **Decided:** none; the role headline only (BRD BR-R10) |
| Q5 | Copy Email button | **Decided:** include, next to the email link (PRD FR13) |
| Q6 | Print / Save as PDF | **Decided:** keep, as in §9 (PRD FR12) |
| Q7 | Typing animation | **Decided:** none (PRD NFR10) |
| Q8 | Project technology labels | **Decided:** only where the CV names the technology for that project; see BRD §15.1 label column (PRD FR8) |
| Q9 | Phone photo placement | **Decided (2026-12-06):** option A, the photo on its own row above the location line on phones; the exact file, unstyled, not printed; tablet and desktop unchanged. **Superseded by Q10.** |
| Q10 | Profile photo | **Decided (2026-12-06):** removed completely: not in the hero, anywhere else on the page, or in print. The hero returns to the approved v0.3 layout. |
| Q11 | Section order | **Decided (2026-12-06):** Selected Projects directly after the hero, before Experience. Navigation order follows. |
| Q12 | Visual refinement and project cards (§12A) | **Decided (2026-12-06):** approved as in §12A, without the "No stack named in CV" chip |
| Q13 | Project titles while names are pending disclosure review | **Decided (2026-12-06):** the anonymised titles in §12A, as proposed. Real names (including Collegemate) stay unpublished until the owner confirms each one. **Superseded by Q14.** |
| Q14 | Project card content | **Decided (2026-12-06, owner instruction):** CV project names, periods, one-line descriptions, every CV point, supported labels; decorative CSS preview. Public release of each name flagged for owner confirmation (BRD §15.1). |
| Q16 | Technology: React + Vite + Tailwind CSS (`ARCHITECTURE.md`) | **Decided (2026-12-06):** approved as in `ARCHITECTURE.md` |
| Q17 | Fonts for the React build | **Decided (2026-12-06):** self-hosted Inter Variable + JetBrains Mono Variable, served from the site (PRD NFR9 updated) |
| Q18 | Optional hero highlight chips (CV facts) | **Decided (2026-12-06):** shown, with exactly "3 years" · "8+ enterprise-scale MERN applications" · "30–40% faster responses" |
| Q15 | "Midnight gradient" direction (§12B) | **Decided (2026-12-06):** approved as proposed. Colour, gradients, animation, transitions and hover effects are allowed; reduced motion must be respected. *Implementation note (not an owner decision):* the mock-up showed "/" between roles; the build keeps the confirmed C3 separator "\|", coloured indigo, so the approved headline text is unchanged. |

| Q19 | Palette (§12D) | **Decided (2026-12-06):** approved as proposed: deep navy base with one electric-blue accent `#4C8DFF` (and its lighter tint for small text); replaces the six project themes, amber figures and the indigo→cyan gradient of §12B/§12C. |
| Q20 | 3D hero object (§12D) | **Decided (2026-12-06):** approved as proposed: CSS-only abstract stack of translucent planes, slow turn and pointer tilt; static under reduced motion; small accent on phones. No WebGL. |
| Q21 | Project card 3D (§12D) | **Decided (2026-12-06):** approved as proposed: one consistent layout; a distinct abstract 3D composition per project in the one blue; hover tilt ≤4° and lift, fine pointers only. |
| Q22 | Full-screen hero layout (§12D) | **Decided (2026-12-06):** approved as proposed: ≥1024 px fills the viewport; At a glance becomes a four-cell dashboard strip; the Q18 highlights float around the 3D object (chips on phones). |

Still open from the BRD (unchanged): disclosure of P1–P6, project URLs, course URL, the phone-free CV PDF, hosting, and the old site's future.

## 14. Next Steps After Approval

1. Optional, per the E2E blueprint: generate `stories/` from the approved PRD with `story-writer`, so each build step has acceptance criteria. This needs your go-ahead.
2. Phase 3: build the first UI in plain HTML, CSS and JavaScript with local placeholders. Then verify it in a browser (screenshots at 375 px and 1440 px, Lighthouse, keyboard pass, JavaScript off, print preview) and bring it to you for review. Nothing is published.
