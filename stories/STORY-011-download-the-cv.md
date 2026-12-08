# STORY-011: Download the CV

Status: todo
Platforms: web
Depends on: STORY-002

As a recruiter, I want to download the owner's CV from the portfolio, so that I can attach it to a candidate profile.

## Acceptance Criteria

- AC1: Until the owner supplies and approves a CV PDF without the phone number, no Download CV button or link appears anywhere on the page.
- AC2: Once the approved PDF is in place, a "Download CV" button in the hero and in the Contact section downloads it from the site itself.
- AC3: Extracting the downloaded PDF's text shows no phone number.
- AC4: The downloaded file is byte-identical to the PDF the owner approved (matching SHA-256).

## Evidence

- AC1:
- AC2:
- AC3:
- AC4:

## Notes

- Sources: PRD FR10, AC4; BRD C18, R5, BR-R6.
- **Blocked on the owner:** a CV PDF without the phone number. AC1 can be verified now; AC2–AC4 only after the file is supplied.
