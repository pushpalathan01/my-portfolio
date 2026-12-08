# STORY-006: See education and courses

Status: done
Platforms: web
Depends on: STORY-013

As a recruiter, I want to see the owner's education and courses, so that I can confirm their qualifications.

## Acceptance Criteria

- AC1: The Education section shows "Bachelor of Computer Applications (BCA)", "Koshys Institute of Management Studies", "2020–2023", "CGPA 9.4" and the CV bullet "Delivered multiple full-stack projects using industry best practices and strengthened expertise in web development." word for word.
- AC2: The Courses entry shows "MERN Stack Development Course – Streakify.in (2023)" as plain text, with no link until the owner supplies a URL.
- AC3: At 375 px the entries are stacked, and at 1440 px they sit side by side, with no horizontal scrolling at either width.

## Evidence

Verified on 2026-12-06 (re-run after adding the education bullet) on the §12D React build (`web/dist/`, served locally with `vite preview`; nothing deployed) in headless Chrome over the DevTools protocol at 320, 375, 768, 1024 and 1440 px. I also looked at the screenshots. Artifacts: `evidence/STORY-006/` (`results.json`, `education-375.png`, `education-768.png`, `education-1440.png`, `regression/`, `story006.mjs`). Content: `web/src/content/education.ts`; unit test `web/src/test/Education.test.tsx` compares it with BRD C11 (§15.3) and C12 (42 tests pass, including the bullet against BRD §15.3); lint 0 problems.

- AC1: Pass. The `h3` is "Bachelor of Computer Applications (BCA)", with "Koshys Institute of Management Studies", the dates pill "2020–2023", the CV bullet "Delivered multiple full-stack projects using industry best practices and strengthened expertise in web development." (word for word, contrast 7.3:1) and "CGPA 9.4" (the figure shown large, text read as "CGPA 9.4"). The section header is "05 · Education", after Skills and before Contact.
- AC2: Pass. The Courses panel shows "MERN Stack Development Course – Streakify.in (2023)" as plain text. There are 0 links in the section.
- AC3: Pass. The panels are stacked at 320 and 375 px and side by side at 768, 1024 and 1440 px. No horizontal scrolling at any width.
- Also checked:
  - Contrast: labels 8.71:1, CGPA label 7.3:1, figure 8.71:1.
  - The panels reveal once on scroll. With JavaScript off or reduced motion on, nothing is hidden.
  - In print, the panels are white with black text.
- Regression: STORY-001, 002, 003, 004, 005, the §12D design and motion checks and the STORY-013 keyboard checks all pass again (`evidence/STORY-006/regression/`).
- Test setup, checked against the owner's condition:
  - The local dev server returns 403 for `unpublished/profile-photo.jpg`, `PRD.md` and `legacy/`, and 200 only for `BRD.md` and `stories/` (DESIGN.md is allowed too).
  - A `../unpublished/…` request gets the app's own HTML fallback, not the file.
  - The production build (`dist/`) contains only `index.html`, the JS, the CSS and the font files, with no reference to `unpublished/`, the photo or the docs.
- Earlier setup note: the unit tests read `BRD.md`, `DESIGN.md` and `stories/`. `web/vite.config.ts` now allows exactly those paths outside `web/` for the local dev and test server (never `unpublished/`); the built site is unaffected.

## Notes

- Sources: PRD FR7; BRD C11, C12, §15.3; DESIGN.md §4.
- Open (owner): the course URL is TBD. A link is added only when the owner supplies it.
- If DESIGN.md §12A (v0.8) is approved, this section uses its shared section header (index rule, `h2`, meta line) and dividers.
- React rebuild: built in `web/` per `ARCHITECTURE.md`; DESIGN.md §12C education cards. Depends on STORY-013.
- 2026-12-06: built to DESIGN.md §12D (the two Education panels) (approved by the owner on 2026-12-06).
- 2026-12-06: built and verified (see Evidence); presented to the owner for review. The panel labels "Degree" and "Courses" are section labels, not CV claims ("Courses" is the CV heading). For owner review: the S1 CV also has an education bullet, "Delivered multiple full-stack projects using industry best practices and strengthened expertise in web development." It is not in BRD C11 or this story, so it is not shown.
- 2026-12-06: owner approved STORY-006 with one content change: show the S1 education bullet word for word. Recorded in BRD v1.4 (C11, §15.3) and AC1; built and re-verified. The "Degree" label stays (owner decision). The Vite test setup was accepted on condition that it only allows `BRD.md`, `DESIGN.md` and `stories/` for local testing and never exposes `unpublished/` or affects the production build (verified above).
- **Approved by the owner on 2026-12-06** (with the education bullet). Status: done.
