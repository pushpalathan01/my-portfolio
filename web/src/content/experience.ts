// Experience (BRD C5–C8, §15.3), word for word. A past role: "2023–2026", never "Present" (BR-R9).
// Metrics are quoted exactly as written in the CV (BR-R5).

export const experience = {
  title: 'Full Stack Engineer',
  employer: 'Streakify Technologies Pvt Ltd',
  location: 'Bangalore, Karnataka, IN',
  dates: '2023–2026',
  points: [
    'Developed and maintained 8+ enterprise-scale MERN applications with full frontend and backend ownership.',
    'Built reusable React components using Hooks and Context API, improving UI consistency and development speed.',
    'Designed and implemented RESTful APIs using Node.js and Express.js.',
    'Modeled MongoDB schemas and optimized queries and aggregation pipelines, improving response times by 30–40%.',
    'Implemented JWT and OAuth-based authentication and authorization.',
    'Integrated frontend and backend systems for seamless data flow.',
    'Set up CI/CD pipelines using GitHub Actions and CircleCI.',
    'Collaborated with designers, product managers, and QA teams to deliver production-ready features.',
  ],
} as const;

/** The CV metrics that are visually emphasised (DESIGN.md §5, STORY-003 AC3). */
export const experienceMetrics = ['8+', '30–40%'] as const;
