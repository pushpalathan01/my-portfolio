# STORY-003: Review professional experience

Status: done
Platforms: web
Depends on: STORY-013

As a hiring manager, I want to read the owner's professional experience with employer, title, dates and achievements, so that I can judge the depth of their work.

## Acceptance Criteria

- AC1: The Experience section shows the job title "Full Stack Engineer", the employer "Streakify Technologies Pvt Ltd", the location "Bangalore, Karnataka, IN" and the dates "2023–2026".
- AC2: The section lists the 8 experience bullets from BRD §15.3, word for word and in the same order.
- AC3: The metrics "8+" and "30–40%" appear exactly as written in the CV and are visually emphasised.
- AC4: The word "Present" does not appear for this role, and nothing describes the role as current.
- AC5: At 320 px width the section is fully readable with no horizontal scrolling, and the dates appear above the role.

## Evidence

Verified on 2026-12-06 on the §12D React build (`web/dist/`, served locally with `vite preview`; nothing deployed) in headless Chrome over the DevTools protocol at 320, 375, 768 and 1440 px. I also looked at the screenshots. Artifacts: `evidence/STORY-003/` (`results.json`, `experience-375.png`, `experience-1440.png`, `regression/`). Content: `web/src/content/experience.ts`; unit tests `web/src/test/Experience.test.tsx` compare it with BRD §15.3 (36 tests pass); lint 0 problems.

- AC1: Pass. The `h3` is "Full Stack Engineer", the employer "Streakify Technologies Pvt Ltd", the location "Bangalore, Karnataka, IN" and the dates pill "2023–2026". The section header is "03 · Experience" with the `h2` "Experience", and the section sits after Selected Projects and before Contact.
- AC2: Pass. 8 points, equal to BRD §15.3 word for word and in order (checked in the browser and by the unit test, which reads the BRD).
- AC3: Pass. Only "8+" and "30–40%" are emphasised (bold, `accent-text` #7DB3FF, 8.71:1); the text around them is unchanged.
- AC4: Pass. "Present" appears nowhere on the page, and the section contains no "current".
- AC5: Pass. No horizontal scrolling at 320, 375, 768 or 1440 px. The dates pill is above the role at every width.
- Also checked:
  - Contrast on the panel: points and location 7.3:1, dates pill 7.72:1.
  - The section reveals once on scroll. With JavaScript off or reduced motion on, nothing is hidden.
  - In print, the panel is white with black text, metrics and rail.
- Regression: STORY-001, STORY-002, STORY-004, the §12D design and motion checks and the STORY-013 keyboard checks all pass again (`evidence/STORY-003/regression/`). The Experience section adds no focusable elements, so the Tab order is unchanged.

## Notes

- Sources: PRD FR6; AC4a; BRD C5–C8, BR-R5, BR-R9; DESIGN.md §4 (rail layout), §5 (metric emphasis).
- No dependencies: this story can be built and checked on its own.
- If DESIGN.md §12A (v0.8) is approved, this section uses its shared section header (index rule, `h2`, meta line) and dividers.
- React rebuild: built in `web/` per `ARCHITECTURE.md`; DESIGN.md §12C timeline rail. Depends on STORY-013.
- 2026-12-06: built to DESIGN.md §12D (the Experience panel with the timeline rail) (approved by the owner on 2026-12-06).
- 2026-12-06: built and verified (see Evidence); presented to the owner for review.
- **Approved by the owner on 2026-12-06.** Status: done.
