# STORY-008: Print or save the page as PDF

Status: in-progress
Platforms: web
Depends on: STORY-001, STORY-002, STORY-003, STORY-004, STORY-005, STORY-006, STORY-007

As a hiring manager, I want to print or save the portfolio as a clean A4 document, so that I can file it or share it with my team.

## Acceptance Criteria

- AC1: A "Print / Save as PDF" button in the footer and in the Contact section opens the browser's print dialog. Ctrl/Cmd+P gives the same output.
- AC2: In Chrome's print preview at A4, the navigation, buttons, Copy control and placeholders are not shown, and the text is dark on a white background.
- AC3: Every printed link shows its URL beside the link text, for example "LinkedIn (linkedin.com/in/pushpalatha-n-909841450)".
- AC4: The printout contains all published content and no phone number, fits in at most 2 A4 pages, and never splits a project card across pages.
- AC5: Content that animates in on screen is fully visible in print.

## Evidence

Verified on 2026-12-06 on the §12D React build (`web/dist/`, served locally with `vite preview`; nothing deployed) in headless Chrome over the DevTools protocol. The A4 PDF is made with Chrome's own print engine (`Page.printToPDF`, the CSS `@page` size and margins honoured), the same output as the print dialog. I looked at every page. Artifacts: `evidence/STORY-008/` (`print-preview-A4.pdf`, `print-preview-page-1.png`, `print-preview-page-2.png`, `print-preview-pages.png`, `print-buttons-1440.png`, `print-buttons-375.png`, `results.json`, `regression/`, `story008.mjs`, `pdflinks.swift`). Code: `web/src/styles/index.css` (print section), `web/src/components/print/PrintButton.tsx`, `PrintContactLine.tsx`. Unit tests `web/src/test/Print.test.tsx` (46 tests pass); lint 0 problems.

- AC1: Pass.
  - A "Print / Save as PDF" button sits in the Contact section and in the footer.
  - Real mouse clicks on each one called `window.print()` (2 calls for 2 clicks; a unit test also covers this).
  - It is a `<button>`, reachable with Tab after the Contact links.
  - Ctrl/Cmd+P uses the same print stylesheet, so it gives the same output.
  - Without JavaScript the buttons are hidden, since they cannot work; Ctrl/Cmd+P still prints.
- AC2: Pass. In print these are hidden: the top bar and navigation, the skip link, every button (0 visible), the Copy control, the hero's 3D object, grid and glow, the project compositions and numbers, the highlights, At a glance, the footer, and the Contact section (its content is in the header line, see Notes). There are no placeholders on the site. The page and body are white. No printed text is lighter than black, and no printed element has a background colour or image.
- AC3: Pass. The only printed links are in the header line: `pushpalatha6000@gmail.com`, "LinkedIn (linkedin.com/in/pushpalatha-n-909841450)" and "GitHub (github.com/pushpalathan01)". Each shows its address, and the PDF keeps them clickable.
- AC4: Pass.
  - The PDF is **2 A4 pages**.
  - All 104 content strings shown on screen are printed with the same text: name, location, roles, summary, the 6 projects with their periods, labels, descriptions and points, the role and its 8 points, every skill, the degree, its bullet, CGPA and the course, and the email, LinkedIn and GitHub. At a glance and the highlights are left out (DESIGN.md §9); every fact in them is printed elsewhere.
  - No phone number appears in the printed text or the PDF's links.
  - No project card is split: in a separate test PDF, each card carried invisible link markers at its top and bottom corners, and all 6 cards have both markers on page 1.
  - The Experience list continues from page 1 onto page 2; no single point is split.
- AC5: Pass. With JavaScript on and nothing scrolled (so no section had revealed yet), 0 animated elements are hidden in print. The same holds with JavaScript off.
- Layout:
  - Black on white; 9–9.5 pt body text with 13 pt section headings.
  - Thin grey outlines around the cards and panels.
  - Projects and skills in two columns, education side by side.
  - Figures in bold ("~35%", "8+", "30–40%"), never broken across lines.
  - A4 with 12 mm top and bottom and 14 mm side margins.
- Regression: STORY-001 to 007, the §12D design and motion checks and the STORY-013 keyboard checks all pass again on the final build (`evidence/STORY-008/regression/`). Tab order now ends … Contact LinkedIn › GitHub › Print / Save as PDF › (footer) Print / Save as PDF › Back to top.

## Notes

- Sources: PRD FR12, AC12; BRD O1 (decided), BR-R6; DESIGN.md §9. The site has no photo (owner decision, 2026-12-06, DESIGN.md Q10).
- Depends on all content stories and navigation, since the printout must be checked against the full page.
- If DESIGN.md §12A (v0.8) is approved: the dark Selected Projects band prints as black on white, and the project preview panels lose their grid and large number in print (period and labels still print as text).
- React rebuild: print styles via Tailwind `print:` variants on the prerendered page.
- 2026-12-06: built to DESIGN.md §12D (print with the 3D object and compositions hidden) (approved by the owner on 2026-12-06).
- 2026-12-06: built and verified (see Evidence); shown to the owner for review before marking complete (owner instruction).
  - Print follows DESIGN.md §9: a compact header (location, name, roles, one contact line with URLs, summary). At a glance and the hero highlights are not printed.
  - The Contact section is not printed either: its name, roles, email, LinkedIn and GitHub are all in the header line.
  - The first print measured 7 pages, because A4's width put the page into its phone layout; the print layout now sets its own columns and spacing.
