# STORY-009: Use the page with keyboard and screen reader

Status: todo
Platforms: web
Depends on: STORY-001, STORY-002, STORY-003, STORY-004, STORY-005, STORY-006, STORY-007, STORY-008

As a visitor using a keyboard or screen reader, I want to reach and understand every part of the page, so that I get the same information as everyone else.

## Acceptance Criteria

- AC1: Every link and button can be reached with Tab in reading order and operated with Enter or Space, and each shows a visible focus outline.
- AC2: Screen-reader landmarks and headings show one main heading and one heading per section, and every image has meaningful alt text or is hidden from screen readers if decorative.
- AC3: Every text and control colour pair meets the contrast ratios in DESIGN.md §7: at least 4.5:1 for text and 3:1 for control borders and focus outlines.
- AC4: With reduced motion turned on, no element moves or fades in, and all content is visible immediately.
- AC5: At 200% browser zoom and at 320 px width, all content is readable without horizontal scrolling. Every tap target is at least 44 × 44 px.
- AC6: Lighthouse Accessibility on the mobile preset scores at least 95.

## Evidence

- AC1:
- AC2:
- AC3:
- AC4:
- AC5:
- AC6:

## Notes

- Sources: PRD NFR1, NFR2, AC6, AC8, AC10; DESIGN.md §7, §10, §12.
- Verified across the whole page, so it depends on all content, navigation and print stories.
- React rebuild: also run `eslint-plugin-jsx-a11y` with zero errors.
