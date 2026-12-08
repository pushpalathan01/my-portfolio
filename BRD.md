# Business Requirements Document (BRD)

## 1. Document Information

- **Project:** Personal portfolio website, Pushpalatha N
- **Version:** 1.4
- **Status:** v0.7 **approved** and the v0.8 photo change **confirmed** by the owner on 2026-12-06. v0.9 records the owner's photo decisions of 2026-12-06 (exact photo, an addition to the approved design, not printed). v1.0 records the owner's decision of 2026-12-06 to remove the profile photo completely. v1.3 records the owner-approved (2026-12-06) rebuild in React + Vite + Tailwind CSS (`ARCHITECTURE.md`). v1.4 adds the S1 education bullet at the owner's request (2026-12-06). Shown for owner review. The open items in §15.1–§15.2 remain open.
- **Owner:** Pushpalatha N
- **Created:** 2026-12-06
- **Last Updated:** 2026-12-06
- **Template:** `e2eengine-main/BRD.md`

### Change log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-06 | First draft; source conflicts listed as open questions |
| 0.2 | 2026-12-06 | Owner decisions applied: uploaded CV is the source of truth; GitHub and LinkedIn URLs confirmed; phone hidden; audience set to recruiters and hiring managers; projects flagged for disclosure review; photo, final CV PDF and hosting set to TBD |
| 0.3 | 2026-12-06 | Owner correction: the owner no longer works at Streakify Technologies. Employer (C5), dates "2023–2026" (C7) and 3 years' experience (C4) confirmed; "Present" removed; BR-R9 added |
| 0.4 | 2026-12-06 | Owner decision: the project list is exactly the six projects in S1, all pending disclosure review. Projects that appear only on the old site removed from the register. Invented anonymisation example removed. |
| 0.5 | 2026-12-06 | Owner confirmed role headline, job title, experience bullets, summary, email and the "CGPA 9.4" label. Confirmed text recorded word for word in §15.3. Download CV kept pending until the owner supplies a version without the phone number. All S1-vs-S2 content conflicts now resolved. |
| 0.6 | 2026-12-06 | Owner supplied a new role headline: "Full Stack Developer \| MERN Stack Developer \| Software Engineer" (S7), shown in the hero and Contact. It describes roles, not current employment or availability (BR-R10). The CV summary stays complete and unchanged. |
| 0.7 | 2026-12-06 | Owner's Phase 2 UI decisions: Technical Document direction; About merged into the hero; built-in system fonts only; Copy Email button; Print / Save as PDF kept (O1 decided); no typing animation; project technology labels only where S1 names the technology (BR-R11, §15.1 label column) |
| 0.8 | 2026-12-06 | Owner supplied and approved a profile photo (S8) for the hero. It is used unedited; any crop, resize or styling needs the owner's approval (BR-R7). |
| 0.9 | 2026-12-06 | Owner confirmed v0.8. Photo decisions: the exact photo, shown whole and unstyled in the hero, as an addition to the approved design (no layout, typography or content change); left out of the A4 print / Save as PDF output. |
| 1.4 | 2026-12-06 | Owner instruction (approving STORY-006): show the S1 education bullet word for word under the degree (C11, §15.3). |
| 1.3 | 2026-12-06 | **Approved by the owner on 2026-12-06:** owner requested React + Vite + Tailwind CSS and a more polished, interactive design. Scope, constraints and out-of-scope items updated to match `ARCHITECTURE.md`; still static, no backend, no deployment. |
| 1.2 | 2026-12-06 | Owner instruction: the Projects section uses the CV project names, periods, descriptions and all CV points. The v1.1 anonymised titles become one-line descriptions. Each name's **public release** stays flagged for owner confirmation (new column in §15.1); the site is local only and nothing is published. P4 is shown as in S1: "Company Product — Collegemate". |
| 1.1 | 2026-12-06 | Owner decisions: Selected Projects directly after the hero; P1–P6 names stay pending disclosure review (Collegemate in particular). Added: anonymised working titles for owner review (§15.1) and the CV project text word for word (§15.3). |
| 1.0 | 2026-12-06 | Owner decision: the profile photo is **removed completely** from the website (hero, every other part of the page, and print). S8 and C17 withdrawn; BR-R7 no longer applies to any published asset. |

### Sources

| ID | Source | Role |
|---|---|---|
| S1 | CV uploaded by the owner on 2026-12-06 (`Pushpalatha.resume.pdf`) | **Source of truth** for experience, skills, education and projects |
| S2 | Existing portfolio site (`../portfolio/index.html` etc.) | Reference only. Where it conflicts with S1, the conflict is flagged for owner confirmation (§15.1). |
| S3 | A4 export of the existing site (`../portfolio/Pushpalatha_N_Portfolio_A4.pdf`) | Reference only. Same content as S2. |
| S4 | Resume served by the existing site (`../portfolio/assets/Pushpalatha_N_Resume.pdf`) | Reference only. Same content as S2. Superseded by S1 for the download button. |
| S5 | Old profile photo (`../portfolio/assets/profile-photo.jpg`) | **Not used**; superseded by S8 |
| S8 | Profile photo supplied by the owner on 2026-12-06 (899 × 1599 px, 99 KB, SHA-256 `378cdb8c…81d2dd`) | **Withdrawn** by the owner, 2026-12-06: not used anywhere on the site. Kept unchanged outside `site/` in `unpublished/profile-photo.jpg`, so it is never deployed. |
| S6 | URLs given by the owner on 2026-12-06 | Source of truth for GitHub and LinkedIn URLs |
| S7 | Role headline given by the owner on 2026-12-06 | Source of truth for the role headline (C3) |

## 2. Executive Summary

Pushpalatha N is a full-stack (MERN) engineer based in Karnataka, India (S1). This project builds a static, single-page portfolio website aimed at **recruiters and hiring managers**. It presents verified experience, skills, education and projects, and offers contact by email, LinkedIn and GitHub.

The site is built in approved phases: BRD/PRD → UI proposal (structure, visual direction, design principles) → first UI in plain HTML/CSS/JavaScript → a decision on frameworks (owner requested React + Vite + Tailwind CSS on 2026-12-06). Every phase needs the owner's explicit approval.

## 3. Business Problem

- **Who has the problem:** recruiters and hiring managers assessing the owner for a role.
- **Current impact:** the existing site (S2) is out of date with the current CV (S1). It differs on employer, title, dates, years of experience, email and projects, and it has no LinkedIn or GitHub links. A reviewer who sees both gets conflicting information.
- **Current workaround:** sending the CV PDF directly.
- **Opportunity lost:** reviewers can't quickly verify the owner's project depth and profiles, and may doubt facts that contradict each other.

## 4. Business Opportunity

- One consistent, credible link to give recruiters and hiring managers.
- Space to show the projects in S1 in more detail than a one-page CV allows, once disclosure is approved.
- The site itself demonstrates frontend craft (accessibility, performance, responsive design).

## 5. Current State

Inspected from S2 on 2026-12-06: a static single page (HTML/CSS/JS, no dependencies) with About, Skills, Experience, a tabbed Projects section and Contact sections. It has a skip link, focus styles, scroll-reveal animation, an active-section highlight in the navigation, and a print stylesheet that produces a one-page A4 PDF (S3). It has no LinkedIn or GitHub links, no analytics, and no hosting recorded.

## 6. Proposed Business Solution

A new static single-page portfolio in `my-portfolio/`:

- Content from S1, S6 and S7 only. Conflicts with S2 are confirmed by the owner before publication.
- Contact through a `mailto:` link, LinkedIn and GitHub. **No public phone number.**
- A "Download CV" button serving the uploaded CV, once the owner has reviewed the final PDF.
- A "Copy email" button next to the email link.
- A Print / Save as PDF option producing a clean A4 printout (owner decision, 2026-12-06).
- Visual direction: "Midnight gradient" (DESIGN.md §12B, approved), refined for the React build in §12C (approved 2026-12-06).
- No backend, database or analytics in this release. Frontend framework: React + Vite + Tailwind CSS (owner decision, 2026-12-06; `ARCHITECTURE.md`).

## 7. Business Goals

| ID | Goal |
|---|---|
| G1 | A recruiter understands who the owner is, their role and core stack within the first screen. |
| G2 | A hiring manager can check experience, skills and approved projects in enough detail to decide whether to make contact. |
| G3 | A reviewer can reach email, LinkedIn or GitHub in one action from any section. |
| G4 | Every published fact matches S1, S6 or S7 and has been confirmed by the owner where S2 differs. |
| G5 | The site itself shows professional frontend quality: accessible, fast, responsive. |

## 8. Success Metrics / KPIs

| ID | Metric | Target | How it is measured |
|---|---|---|---|
| M1 | Content accuracy | Every published fact traced to S1 or S6, with zero unconfirmed conflicts | Content trace table (PRD FR11), reviewed by the owner |
| M2 | Accessibility | WCAG 2.2 AA; Lighthouse Accessibility ≥ 95 | Lighthouse plus a manual keyboard and screen-reader pass |
| M3 | Performance | Lighthouse Performance ≥ 90 on mobile | Lighthouse mobile preset |
| M4 | SEO basics | Lighthouse SEO ≥ 95 | Lighthouse |
| M5 | Contact reachability | Email, LinkedIn and GitHub reachable in one click or tap from the first screen | Manual check at phone and desktop widths |
| M6 | Business outcome (owner-tracked) | Recruiter contacts and interview requests that mention the site | Tracked by the owner; the site has no analytics |

## 9. Stakeholders

| Stakeholder | Role |
|---|---|
| Pushpalatha N | Owner, content authority, the only approver at every phase gate |
| Claude (E2E SD1/SD2/SD3 roles) | Drafts documents, designs and builds; verifies independently before each handover. Never approves on the owner's behalf. |

## 10. Target Customers / Users

| User | Need | Context |
|---|---|---|
| **Recruiters** (primary) | Confirm role fit, experience and stack quickly; find contact details and LinkedIn | Often on a phone; short visits |
| **Hiring managers and engineers** (primary) | Judge technical depth from experience, projects and GitHub | Often on a desktop; closer reading |

Freelance or potential clients are **not** a target audience for this release (owner decision, 2026-12-06).

## 11. Business Requirements

| ID | Requirement | Goal |
|---|---|---|
| BR1 | Present the owner's identity, role, location and stack summary immediately. | G1 |
| BR2 | Present professional experience, technical skills, education and courses as stated in S1. | G2, G4 |
| BR3 | Present only the projects the owner has cleared for public disclosure, with links only where the owner supplies them. | G2, G4 |
| BR4 | Offer contact by `mailto:` email with a Copy Email button, LinkedIn and GitHub, plus a CV download once the owner approves the PDF. | G3 |
| BR5 | Publish only owner-confirmed facts. Any conflict or pending disclosure blocks publication of the affected item. | G4 |
| BR6 | Work well on phones and desktops and with keyboard and screen readers. | G5 |
| BR7 | Remain a static site with no backend or database. | Scope |
| BR8 | Offer a Print / Save as PDF output on A4 (owner decision, 2026-12-06). | G2 |

## 12. Business Rules

- **BR-R1:** Nothing is invented or assumed. Missing information is marked **TBD**.
- **BR-R2:** S1 is the source of truth. Where S2 differs, the S1 value is proposed and **flagged for owner confirmation**, never chosen silently.
- **BR-R3:** Only URLs supplied by the owner are used. No LinkedIn, GitHub, project or course URL is guessed or derived.
- **BR-R4:** A client or company project's name and details are published only if the owner confirms they are publicly available or that the owner has permission. Otherwise they are marked **Pending disclosure review**.
- **BR-R5:** Metrics are quoted exactly as written in S1.
- **BR-R6:** The phone number is not displayed publicly.
- **BR-R7:** No photo is published (owner decision, 2026-12-06). If the owner supplies a photo again, it is used exactly as supplied. Cropping, resizing, recompressing, filters or other styling of the image need the owner's explicit approval first.
- **BR-R8:** Each phase starts only after the owner explicitly approves the previous one. Claude never marks a document or phase approved.
- **BR-R9:** The Streakify Technologies role is a past role. It is shown as "2023–2026", and no text (hero, summary, experience, metadata) may describe it as current or use "Present".
- **BR-R10:** The role headline (C3) describes the owner's professional roles and the kind of roles relevant to their profile. No text, label or call to action may state or imply current employment or availability (for example "currently at", "open to work", "available for hire", "hire me").
- **BR-R11:** A project shows a technology label only when S1's text for that project names the technology explicitly (§15.1, label column). No technology is inferred or invented. "MERN" is shown as written in S1 and is not expanded into its four parts.

## 13. Scope

### In Scope

- Static single-page portfolio, built with React + Vite + Tailwind CSS and prerendered to static files (owner decision, 2026-12-06). The first UI was plain HTML, CSS and JavaScript.
- Sections: hero (including the CV summary; no separate About section), experience, projects, skills, education and courses, contact.
- Email (`mailto:`), LinkedIn and GitHub links.
- CV download, after the owner reviews the PDF.
- Responsive layout, accessibility, basic SEO metadata.
- Print / Save as PDF (A4).
- Copy Email button.

### Out of Scope (this release)

- Backend, database, contact form.
- Any framework, library or build tool beyond `ARCHITECTURE.md` §2.
- Analytics, cookies, third-party scripts.
- Public phone number.
- Content aimed at freelance clients.
- Any project not listed in S1.
- Blog, CMS, multiple languages.
- Typing or text-writing animation (owner decision, 2026-12-06).
- Web fonts from third parties. Self-hosted Inter + JetBrains Mono are allowed (owner decision Q17, 2026-12-06).
- Hosting and deployment (decided later).

## 14. Constraints

- Plain HTML, CSS and JavaScript for the first UI; React + Vite + Tailwind CSS for the rebuild once `ARCHITECTURE.md` is approved.
- No backend, so contact uses links only.
- Content limited to S1, S6 and S7, plus owner confirmations.
- Built-in system fonts only.
- No profile photo (owner decision, 2026-12-06; BR-R7).

## 15. Assumptions

None. Anything not confirmed is listed in §15.1 or §15.2.

### 15.1 Content register

Status key:

- **Confirmed:** the owner has confirmed it, or all sources agree.
- **Confirm (conflict):** S1 is proposed, but S2 differs, so the owner must confirm.
- **Pending disclosure review:** the owner must confirm the item may be made public.
- **TBD:** missing.
- **Excluded:** not used, by owner decision.

| ID | Item | Proposed value (from S1 / S6) | Existing site (S2) | Status |
|---|---|---|---|---|
| C1 | Name | Pushpalatha N | Same | Confirmed |
| C2 | Location | Karnataka, India | Same | Confirmed |
| C3 | Role headline | "Full Stack Developer \| MERN Stack Developer \| Software Engineer" (S7, §15.3) | "MERN Stack Developer \| Full Stack Engineer" | **Confirmed** by the owner, 2026-12-06. Replaces the v0.5 headline. Shown in the hero and Contact sections. Role descriptor only (BR-R10). |
| C4 | Years of experience | 3 years | Around 4 years | **Confirmed** by the owner, 2026-12-06 |
| C5 | Employer | Streakify Technologies Pvt Ltd, Bangalore, Karnataka, IN | Accenture, Bangalore | **Confirmed** by the owner, 2026-12-06 (former employer) |
| C6 | Job title | Full Stack Engineer | MERN Stack Developer | **Confirmed** by the owner, 2026-12-06 |
| C7 | Employment dates | 2023–2026 | Jan 2023 – Present | **Confirmed** by the owner, 2026-12-06. The owner no longer works there. Shown as "2023–2026" everywhere, never "Present" (BR-R9). |
| C8 | Experience bullets | The 8 bullets in S1 (§15.3) | 6 different bullets | **Confirmed** by the owner, 2026-12-06 |
| C9 | Summary | S1 summary paragraph, with no added claims (§15.3) | Different wording, "around 4 years" | **Confirmed** by the owner, 2026-12-06 |
| C10 | Technical skills | S1 list (adds CircleCI under DevOps & Tools) | Same apart from CircleCI | Confirmed (S1) |
| C11 | Education | BCA, Koshys Institute of Management Studies, 2020–2023, score 9.4, plus one bullet (§15.3) | Same, labelled "CGPA 9.4" | **Confirmed** by the owner, 2026-12-06: shown as "CGPA 9.4"; the S1 bullet is shown word for word (owner instruction, 2026-12-06) |
| C12 | Course | MERN Stack Development Course, Streakify.in (2023) | Not present | Confirmed (S1). Course link: TBD (no URL supplied) |
| C13 | Email | pushpalatha6000@gmail.com | pushpalatha.pn01@gmail.com | **Confirmed** by the owner, 2026-12-06 |
| C14 | Phone | — | +91 9180356788 | **Excluded** (not shown publicly) |
| C15 | GitHub | https://github.com/pushpalathan01 | Not present | Confirmed (S6) |
| C16 | LinkedIn | https://www.linkedin.com/in/pushpalatha-n-909841450/ | Not present | Confirmed (S6). S1 shows the label "pushpalathan01" next to the LinkedIn icon; the site will use the owner-supplied URL. |
| C17 | Profile photo | S8, `site/assets/profile-photo.jpg` (899 × 1599 px, 99 KB, SHA-256 `378cdb8c…81d2dd`) | S5 (different photo) | **Withdrawn** by the owner, 2026-12-06: removed completely (hero, rest of the page, print). DESIGN.md §11.1, Q10. |
| C18 | Download CV file | Uploaded CV (S1) | S4 | **Pending:** the owner will supply a CV version without the phone number. Until then the download is not offered (see R5). |
| C19 | Hosting | — | — | TBD |

**Projects.** The project list is exactly the six projects in S1 (owner decision, 2026-12-06). Every project is Pending disclosure review, and every project URL is TBD.

| ID | Project (as named in S1) | Period (S1) | S1 label | Technology labels allowed (named in S1's text for this project) | Disclosure | URL |
|---|---|---|---|---|---|---|
| P1 | Kolar Nirmithi Kendra | 2023 – 2024 | — | MERN, MongoDB, React | Pending disclosure review | TBD |
| P2 | ExamGPT | 2024 – 2025 | — | Node.js, MongoDB | Pending disclosure review | TBD |
| P3 | Avola App | 2025 – 2026 | — | MERN | Pending disclosure review | TBD (S1 shows no link icon for this project) |
| P4 | Company Product — Collegemate | 2024 – 2025 | "Company Product" | None (S1 names no specific technology) | Pending disclosure review | TBD |
| P5 | Reho UPVC — Admin Panel | 2025 – 2026 | — | React, Node.js | Pending disclosure review | TBD |
| P6 | SpaceMaster.io — MERN Full Stack Project | 2024 – 2024 | — | MERN, REST APIs, MongoDB | Pending disclosure review | TBD |

For each of P1–P6 the owner confirms one of: **publish with its name**, **publish anonymised** (neutral wording written or approved by the owner), or **omit**. If every project is held back, the Projects section is not published.

**Owner instruction (2026-12-06, supersedes the v1.1 anonymised titles):** the Projects section uses the CV project names, periods, descriptions and every CV point. Names that may need disclosure approval are flagged for the owner's review below, not changed or published silently. The site is a local build only; nothing is published.

| ID | Name shown (S1) | Period shown | One-line description (owner-approved, 2026-12-06) | Public release of the name |
|---|---|---|---|---|
| P1 | Kolar Nirmithi Kendra | 2023–2024 | Full-stack MERN application | **Flagged:** owner to confirm before publishing |
| P2 | ExamGPT | 2024–2025 | AI-driven exam prep platform | **Flagged:** owner to confirm before publishing |
| P3 | Avola App | 2025–2026 | Production-grade MERN application | **Flagged:** owner to confirm before publishing |
| P4 | Company Product — Collegemate | 2024–2025 | Live company product | **Flagged, high priority:** a company product; the owner said it especially needs confirmation that it can be named publicly |
| P5 | Reho UPVC — Admin Panel | 2025–2026 | Admin dashboard | **Flagged:** owner to confirm before publishing |
| P6 | SpaceMaster.io — MERN Full Stack Project | 2024 | Public website and admin dashboard | **Flagged:** owner to confirm before publishing |

**Release gate:** no build with any flagged name is published until the owner confirms that name, anonymises it (the one-line description can serve as the title) or omits the project.

**"~" figures:** S1 writes "~35%", "~40%" and "~40–60%"; the owner's instruction of 2026-12-06 spelled them "approximately". The page shows S1's "~", and screen readers hear "approximately". If the owner prefers the word on screen, only the display changes.

### 15.2 Other open items

| ID | Item | Status |
|---|---|---|
| O1 | Print / Save as PDF | **Decided** by the owner, 2026-12-06: keep (design in `DESIGN.md` §9) |
| O2 | Hosting target | TBD (decide later) |
| O3 | Future of the old site in `../portfolio/` | TBD |

### 15.3 Confirmed text (word for word from S1)

Confirmed by the owner on 2026-12-06. The site uses this text exactly. Where the PDF's text layer drops the "fl" ligature ("fow"), the spelling follows the rendered CV ("flow").

**Role headline (C3, from S7, the owner's wording):**
> Full Stack Developer | MERN Stack Developer | Software Engineer

This describes roles, not current employment or availability (BR-R10). The job title in Experience stays "Full Stack Engineer" (C6), as in the CV.

**Summary (C9):**
> Full-stack engineer with 3 years of experience in MERN application development, scalability, and maintenance. Strong expertise in React (Hooks, Context API, Redux), Node.js, Express, and MongoDB, with hands-on experience in authentication, performance optimization, and CI/CD. Proven ability to work across product, design, and backend teams to deliver production-ready solutions.

The summary is shown complete and unchanged.

**Experience (C5–C8):** Full Stack Engineer, Streakify Technologies Pvt Ltd, Bangalore, Karnataka, IN, 2023–2026

1. Developed and maintained 8+ enterprise-scale MERN applications with full frontend and backend ownership.
2. Built reusable React components using Hooks and Context API, improving UI consistency and development speed.
3. Designed and implemented RESTful APIs using Node.js and Express.js.
4. Modeled MongoDB schemas and optimized queries and aggregation pipelines, improving response times by 30–40%.
5. Implemented JWT and OAuth-based authentication and authorization.
6. Integrated frontend and backend systems for seamless data flow.
7. Set up CI/CD pipelines using GitHub Actions and CircleCI.
8. Collaborated with designers, product managers, and QA teams to deliver production-ready features.

**Project text (P1–P6), word for word from S1.** Spelling follows the printed CV: the PDF text layer drops the "fi" and "fl" letter pairs ("efciency", "fow", "workfows"), so those words are restored as printed. No project or client name appears in these points.

- P1 (2023 – 2024): Developed full-stack MERN application, improving operational efficiency by ~35%. · Enhanced MongoDB queries, cutting data retrieval time by ~40%. · Strengthened frontend performance through reusable React components.
- P2 (2024 – 2025): Delivered AI-driven exam prep platform with adaptive tests and analytics. · Improved Node.js APIs and MongoDB queries, boosting response speed by ~40–60%. · Enabled real-time performance tracking to increase user engagement.
- P3 (2025 – 2026): Developed a production-grade MERN application with active users. · Managed API design, authentication, and performance tuning. · Worked with product and design teams during active development.
- P4 (2024 – 2025): Developed core modules for a live company product used by real users. · Integrated backend APIs with frontend components for reliable data flow. · Ensured scalability, data consistency, and maintainable code.
- P5 (2025 – 2026): Developed an admin dashboard using React and Node.js. · Established role-based access control and secure API integration. · Improved database queries and streamlined admin workflows.
- P6 (2024 – 2024): Engineered end-to-end MERN application with public website and admin dashboard. · Integrated secure REST APIs and optimized MongoDB queries.

**Education (C11):** Bachelor of Computer Applications (BCA), Koshys Institute of Management Studies, 2020–2023, CGPA 9.4

> Delivered multiple full-stack projects using industry best practices and strengthened expertise in web development.

**Contact (C13, C15, C16):** pushpalatha6000@gmail.com · https://www.linkedin.com/in/pushpalatha-n-909841450/ · https://github.com/pushpalathan01

## 16. Dependencies

- A phone-free CV PDF from the owner (C18).
- Owner disclosure decisions on P1–P6.
- Owner approval at each phase gate.
- Hosting account (when O2 is decided).

## 17. Competitive / Market Context

Not researched. Optional research on reference portfolios is part of Phase 2 and needs the owner's approval.

## 18. Business Model / Revenue Impact

No direct revenue. The value is career opportunities, tracked by the owner (M6).

## 19. Compliance and Policy Requirements

- **Personal data:** no phone number on the site. Email is published only once confirmed (C13).
- **Employer and client confidentiality:** project names and details are published only after disclosure review (BR-R4).
- **Accessibility:** WCAG 2.2 AA target.
- **Privacy:** no cookies, tracking or third-party scripts.

## 20. Risks

| ID | Risk | Impact | Mitigation |
|---|---|---|---|
| R1 | Conflicting facts published | Credibility loss | BR-R2: S2 conflicts confirmed before publishing |
| R2 | Client project disclosed without permission | Confidentiality or contract issue | BR-R4: disclosure review per project |
| R3 | Guessed URLs pointing at the wrong profile | Credibility loss | BR-R3: owner-supplied URLs only |
| R4 | Projects section empty after review | Weaker evidence of depth | Anonymised-project option; GitHub link as an alternative signal |
| R5 | **The uploaded CV (S1) shows the phone number "8088071881".** Serving it as the download makes the phone number public, against BR-R6. | Phone exposed | The owner will supply a CV version without the phone number. The download is not offered until then (C18). |
| R6 | Scope creep into a backend or framework | Delay | Phase gates (BR-R8) |

## 21. Business Acceptance Criteria

- BAC1: Every item in §15.1 is Confirmed or Excluded. Nothing published is still flagged Confirm, Pending or TBD.
- BAC2: The owner explicitly approves the BRD, the PRD, the UI proposal and the built UI, each separately.
- BAC3: M2–M5 met, with the evidence recorded.

## 22. Traceability

| Business requirement | PRD requirements |
|---|---|
| BR1 | FR1, FR2, FR14 |
| BR2 | FR4, FR5, FR6, FR7 |
| BR3 | FR8 |
| BR4 | FR3, FR9, FR10, FR13 |
| BR5 | FR11 |
| BR6 | NFR1–NFR5 |
| BR7 | NFR6, NFR8 |
| BR8 | FR12 |

## 23. Approval / Sign-off

| Name | Role | Decision | Date |
|---|---|---|---|
| Pushpalatha N | Owner | v0.5 **Approved** for Phase 2 (owner's message) | 2026-12-06 |
| Pushpalatha N | Owner | v0.7 **Approved** (owner's message) | 2026-12-06 |
| Pushpalatha N | Owner | v0.8 (profile photo) **Confirmed** (owner's message) | 2026-12-06 |
| Pushpalatha N | Owner | v0.9 (photo decisions recorded) | Shown for review |
| Pushpalatha N | Owner | v1.0 (photo removed: owner's instruction) | Shown for review |
| Pushpalatha N | Owner | STORY-001 (hero, no photo) **Approved**; Selected Projects moved directly after the hero **Approved**; P1–P6 names stay pending disclosure review (owner's message) | 2026-12-06 |
| Pushpalatha N | Owner | DESIGN.md v0.8 visual direction (Q12), anonymised titles P1–P6 (Q13) and the build order 004 → 002 → 003 → 005 → 006 → 007 → 008 → 009 → 010 (011 blocked) **Approved** (owner's message) | 2026-12-06 |
| Pushpalatha N | Owner | React + Vite + Tailwind CSS (`ARCHITECTURE.md`, Q16), self-hosted Inter + JetBrains Mono (Q17), hero highlight chips with the proposed wording (Q18), DESIGN.md §12C and the build order 012 → 013 → 002 → 003 → 005 → 006 → 007 → 008 → 009 → 010 (011 blocked) **Approved** (owner's message "approve") | 2026-12-06 |
| Pushpalatha N | Owner | DESIGN.md v1.0 "Midnight gradient" direction (Q15): colour, gradients, animation, transitions and hover effects **Approved** (owner's message) | 2026-12-06 |
| Pushpalatha N | Owner | User stories (`stories/`, STORY-001–011) and build order **Approved** (owner's message) | 2026-12-06 |

## 24. Relationship to Other Project Documents

- **BRD (this document):** why the site exists, for whom, how success is judged, and the content register.
- **PRD (`PRD.md`):** what the site contains and how each requirement is verified.
- **UI proposal (`DESIGN.md`):** structure, visual direction, typography, colour, components, motion and the Print / Save as PDF design. The owner's decisions of 2026-12-06 are recorded there.

## 25. Definition of Done

This BRD is done when the owner has signed off in §23. Publishing the site additionally needs BAC1.
