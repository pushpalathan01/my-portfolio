# STORY-010: Fast, private and findable page

Status: todo
Platforms: web
Depends on: STORY-001, STORY-002, STORY-003, STORY-004, STORY-005, STORY-006, STORY-007, STORY-008

As a recruiter on a phone, I want the portfolio to load quickly, respect my privacy and be easy to find in search results, so that I can view it anywhere without friction.

## Acceptance Criteria

- AC1: Lighthouse on the mobile preset scores Performance ≥ 90, SEO ≥ 95 and Best Practices ≥ 90, with the scores recorded.
- AC2: On page load the network panel shows no requests to other domains and no font files, and no cookies are set.
- AC3: The browser tab title reads "Pushpalatha N · Full Stack Developer | MERN Stack Developer | Software Engineer". The page has a meta description and Open Graph title and description made only of confirmed content.
- AC4: With JavaScript disabled, all content is visible and readable.
- AC5: There is no typing or text-writing animation, and no looping animation.
- AC6: The page works in current Chrome, Safari, Firefox and Edge and in iOS Safari and Android Chrome, with no missing content or broken layout.

## Evidence

- AC1:
- AC2:
- AC3:
- AC4:
- AC5:
- AC6:

## Notes

- Sources: PRD NFR3–NFR10, AC7, AC9, AC11, AC16; DESIGN.md §5, §10.
- Hosting is TBD, so scores are measured on a local server until a host is chosen.
- React rebuild: measure the prerendered `web/dist/` build; bundle and font sizes (if Q17 adopts self-hosted fonts) count toward NFR3.
