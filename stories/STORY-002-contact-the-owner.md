# STORY-002: Contact the owner

Status: done
Platforms: web
Depends on: STORY-001, STORY-013

As a recruiter, I want to reach the owner by email, LinkedIn or GitHub from the first screen and from a contact section, so that I can start a conversation without searching.

## Acceptance Criteria

- AC1: At 375 px and 1440 px widths, the first screen has "Email me" (opening `mailto:pushpalatha6000@gmail.com`), LinkedIn and GitHub actions, each reachable in one click or tap without scrolling.
- AC2: The Contact section shows "Pushpalatha N", the role headline "Full Stack Developer | MERN Stack Developer | Software Engineer", the email address, and links to exactly https://www.linkedin.com/in/pushpalatha-n-909841450/ and https://github.com/pushpalathan01. The external links open in a new tab, and screen readers announce that they do.
- AC3: Pressing "Copy" next to the email puts exactly `pushpalatha6000@gmail.com` on the clipboard. "Copied" is shown and announced to screen readers, then the label returns after about 2 seconds.
- AC4: If the browser blocks clipboard access, the email address is selected on screen and a hint says to copy it manually.
- AC5: With JavaScript disabled, the Copy button is not shown, and the email link still opens the mail app.
- AC6: No phone number appears anywhere on the page, in its metadata or in its source, and the Contact section has no availability statement.

## Evidence

Verified on 2026-12-06 on the §12D React build (`web/dist/`, served locally with `vite preview`; nothing deployed) in headless Chrome over the DevTools protocol at 320, 375, 768 and 1440 px. I also looked at the screenshots. Artifacts: `evidence/STORY-002/` (`results.json`, `hero-actions-375.png`, `hero-actions-1440.png`, `contact-1440.png`, `contact-copied-1440.png`, `contact-blocked-1440.png`, `regression/`). Unit tests: `web/src/test/CopyEmail.test.tsx`, `content.test.ts` (33 tests pass); lint 0 problems; `npm audit` 0 vulnerabilities.

- AC1: Pass. At 320, 375, 768 and 1440 px, "Email me" (`mailto:pushpalatha6000@gmail.com`), LinkedIn and GitHub are inside the first screen without scrolling, each 48 px tall. On phones they sit directly under the roles and above the summary (DESIGN.md §4 phone wireframe); on desktop they follow the summary.
- AC2: Pass. The Contact section shows "Pushpalatha N", the three roles (separated by "|"), the email and exactly the two BRD URLs. The external links have `target="_blank" rel="noopener noreferrer"`, and their accessible names end with "(opens in a new tab)".
- AC3: Pass. In the browser the clipboard read back `pushpalatha6000@gmail.com`; the button showed "Copied" and the polite live region said "Email address copied"; after 2 s the label was "Copy" again and the status was empty.
- AC4: Pass. With clipboard writes rejected, the selection equals the email address and the visible hint reads "Copying is blocked here. The address is selected: copy it manually." Also covered by unit tests (rejected promise, and no clipboard API).
- AC5: Pass. With JavaScript disabled, the Copy button computes to `display: none`, and both the hero and Contact email links are `mailto:` links.
- AC6: Pass. No phone number in the page text, metadata, HTML, JS or CSS. The source scan's only long-number hits are not phone numbers: `2147483647` (Tailwind's `rounded-full`) and React's internal input-type list. There is no availability statement or banned wording.
- Regression: STORY-001 (all 4 widths), STORY-004 (§12D), the §12D design and motion checks and the STORY-013 keyboard checks all pass again (`evidence/STORY-002/regression/`). Tab order: Skip link › PN › Email me › LinkedIn › GitHub › (Selected projects ↓, desktop) › … › email › Copy › LinkedIn › GitHub › Back to top. No third-party requests. The only console message is the browser's automatic `/favicon.ico` 404, which STORY-010 handles.

## Notes

- Sources: PRD FR3, FR9, FR13; AC2, AC3, AC4, AC13, AC14; BRD C13, C15, C16, BR-R6, BR-R10; DESIGN.md §4 (Contact), §6.1.
- Depends on STORY-001 because AC1 checks the hero actions.
- The Download CV action is a separate story (STORY-011).
- React rebuild (owner request, 2026-12-06): built as React components in `web/` per `ARCHITECTURE.md` and DESIGN.md §12C (buttons with sheen, arrow nudge and the Copy Email check morph). Depends on STORY-013.
- 2026-12-06: built to DESIGN.md §12D (the hero actions and the Contact panel) (approved by the owner on 2026-12-06).
- 2026-12-06: built and verified (see Evidence). For owner review: on phones the actions are placed under the roles, before the summary, so they are in the first screen (AC1, DESIGN.md §4). DESIGN.md §12D lists the phone order as "… summary › highlights › actions"; one of the two needs the owner's decision. The Contact section uses the index "06" from the design, although sections 03–05 are not built yet.
- **Approved by the owner on 2026-12-06** as built (actions under the roles on phones; DESIGN.md §12D phone order updated to match). Status: done. The release gate on project names (BRD §15.1) still applies before any publishing.
