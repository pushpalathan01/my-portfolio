# STORY-005: Scan technical skills

Status: done
Platforms: web
Depends on: STORY-013

As a hiring manager, I want to scan the owner's technical skills grouped by area, so that I can match them against a role's requirements.

## Acceptance Criteria

- AC1: The Skills section shows four groups in this order: Frontend, Backend, Database, DevOps & Tools.
- AC2: Each group lists exactly the items in the CV (see Notes), word for word, with no items added or removed.
- AC3: No proficiency levels, percentages, stars or progress bars are shown.
- AC4: The groups appear as 4 columns at 1440 px, 2 columns at 768 px and 1 column at 375 px, with no horizontal scrolling.

## Evidence

Verified on 2026-12-06 on the §12D React build (`web/dist/`, served locally with `vite preview`; nothing deployed) in headless Chrome over the DevTools protocol at 320, 375, 768, 1024 and 1440 px. I also looked at the screenshots. Artifacts: `evidence/STORY-005/` (`results.json`, `skills-375.png`, `skills-768.png`, `skills-1440.png`, `regression/`, and the check scripts). The list was also compared with the S1 CV itself (`Pushpalatha.resume.pdf`, "TECHNICAL SKILLS"): it matches the Notes below. Content: `web/src/content/skills.ts`; unit test `web/src/test/Skills.test.tsx` compares it with the CV list in these Notes (38 tests pass); lint 0 problems.

- AC1: Pass. The section header is "04 · Skills" with the `h2` "Skills", after Experience and before Contact. The four `h3` groups are Frontend, Backend, Database and DevOps & Tools, in that order.
- AC2: Pass. Every group's chips equal the CV list word for word and in order: 10, 6, 5 and 6 items. Items with brackets stay as one chip ("React.js (Hooks, Context API)", "CI/CD (GitHub Actions, CircleCI)", "AWS (EC2, S3, Lambda)").
- AC3: Pass. There are no `progress`, `meter` or SVG elements in the section, and no "%", stars or level words.
- AC4: Pass.
  - 1440 px: 4 columns in 1 row.
  - 768 px: 2 columns in 2 rows.
  - 375 and 320 px: 1 column.
  - No horizontal scrolling at any width, and no chip runs outside its panel.
  - 1024 px shows 2 × 2: four columns start at 1280 px so the longest chips stay on one line.
- Also checked:
  - Contrast: chips 15.53:1, headings 8.71:1.
  - Hovering a chip with a mouse tints it blue, with no movement.
  - The panels reveal once on scroll (60 ms apart). With JavaScript off or reduced motion on, nothing is hidden.
  - In print, the panels are white with black text and grey chip outlines.
- Regression: STORY-001, 002, 003, 004, the §12D design and motion checks and the STORY-013 keyboard checks all pass again (`evidence/STORY-005/regression/`). The keyboard check now waits for smooth scrolling to finish before measuring. The page is longer, so the jump to the Contact email takes more than the old fixed 1 s wait; it ends fully in view.

## Notes

- Sources: PRD FR5; BRD C10; DESIGN.md §4, §6.1.
- CV list (S1):
  - Frontend: React.js (Hooks, Context API), Redux, JavaScript ES6+, HTML5, CSS3, Bootstrap, Tailwind CSS, PrimeReact, Next.js, React Native (Expo)
  - Backend: Node.js, Express.js, RESTful APIs, JWT & OAuth authentication, GraphQL, Third-party API integration
  - Database: MongoDB, Mongoose, Aggregation Pipelines, Schema Design, MySQL
  - DevOps & Tools: Git, GitHub, CI/CD (GitHub Actions, CircleCI), AWS (EC2, S3, Lambda), Postman, Jest
- If DESIGN.md §12A (v0.8) is approved, this section uses its shared section header (index rule, `h2`, meta line) and dividers.
- React rebuild: built in `web/` per `ARCHITECTURE.md`; DESIGN.md §12C skill chips. Depends on STORY-013.
- 2026-12-06: built to DESIGN.md §12D (the four Skills panels) (approved by the owner on 2026-12-06).
- 2026-12-06: built and verified (see Evidence); presented to the owner for review.
- **Approved by the owner on 2026-12-06** (including 2 × 2 at 1024 px, four across from 1280 px). Status: done.
