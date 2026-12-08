// CV content for the hero. Source: BRD §15.1 (C1–C4, C6, C7, C9, C11) and §15.3, word for word.
// content.test.ts fails if any of this drifts from the BRD.

export const profile = {
  name: { given: 'Pushpalatha', initial: 'N' },
  location: 'Karnataka, India',
  /** Role headline (C3). Rendered as a list; the "|" separators are decorative. */
  roles: ['Full Stack Developer', 'MERN Stack Developer', 'Software Engineer'],
  /** CV summary (C9), complete and unchanged. */
  summary:
    'Full-stack engineer with 3 years of experience in MERN application development, scalability, and maintenance. Strong expertise in React (Hooks, Context API, Redux), Node.js, Express, and MongoDB, with hands-on experience in authentication, performance optimization, and CI/CD. Proven ability to work across product, design, and backend teams to deliver production-ready solutions.',
  /** Hero highlights (DESIGN.md §12C, Q18, owner-approved wording). */
  highlights: ['3 years', '8+ enterprise-scale MERN applications', '30–40% faster responses'],
  /** "At a glance" panel (DESIGN.md §3–§4). */
  glance: [
    { term: 'Experience', value: '3 years' },
    { term: 'Last role', value: 'Full Stack Engineer, Streakify Technologies Pvt Ltd, 2023–2026' },
    { term: 'Core stack', value: 'React, Node.js, Express, MongoDB' },
    { term: 'Education', value: 'BCA, CGPA 9.4' },
  ],
} as const;

export const fullName = `${profile.name.given} ${profile.name.initial}`;
