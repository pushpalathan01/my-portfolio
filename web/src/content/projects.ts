// The six CV projects. Source: BRD §15.1 (names shown, periods, one-line descriptions,
// technology labels) and §15.3 (points, word for word). No URLs, screenshots or extra
// details: none have been supplied (BRD BR-R3).
//
// RELEASE GATE (BRD §15.1): every name below is flagged for the owner's confirmation
// (P4 Collegemate is high priority). No build containing an unconfirmed name is published.

export type ProjectTheme = 1 | 2 | 3 | 4 | 5 | 6;

export interface Project {
  id: 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
  name: string;
  period: string;
  description: string;
  /** Only technologies named in the CV text for this project. */
  labels: readonly string[];
  /** CV points, word for word. "~" figures are rendered as "approximately" for screen readers. */
  points: readonly string[];
  /** Which abstract 3D composition the preview uses (DESIGN.md §12D, Q21). */
  theme: ProjectTheme;
}

export const projects: readonly Project[] = [
  {
    id: 'P1',
    name: 'Kolar Nirmithi Kendra',
    period: '2023–2024',
    description: 'Full-stack MERN application',
    labels: ['MERN', 'MongoDB', 'React'],
    points: [
      'Developed full-stack MERN application, improving operational efficiency by ~35%.',
      'Enhanced MongoDB queries, cutting data retrieval time by ~40%.',
      'Strengthened frontend performance through reusable React components.',
    ],
    theme: 1,
  },
  {
    id: 'P2',
    name: 'ExamGPT',
    period: '2024–2025',
    description: 'AI-driven exam prep platform',
    labels: ['Node.js', 'MongoDB'],
    points: [
      'Delivered AI-driven exam prep platform with adaptive tests and analytics.',
      'Improved Node.js APIs and MongoDB queries, boosting response speed by ~40–60%.',
      'Enabled real-time performance tracking to increase user engagement.',
    ],
    theme: 2,
  },
  {
    id: 'P3',
    name: 'Avola App',
    period: '2025–2026',
    description: 'Production-grade MERN application',
    labels: ['MERN'],
    points: [
      'Developed a production-grade MERN application with active users.',
      'Managed API design, authentication, and performance tuning.',
      'Worked with product and design teams during active development.',
    ],
    theme: 3,
  },
  {
    id: 'P4',
    name: 'Company Product — Collegemate',
    period: '2024–2025',
    description: 'Live company product',
    labels: [],
    points: [
      'Developed core modules for a live company product used by real users.',
      'Integrated backend APIs with frontend components for reliable data flow.',
      'Ensured scalability, data consistency, and maintainable code.',
    ],
    theme: 4,
  },
  {
    id: 'P5',
    name: 'Reho UPVC — Admin Panel',
    period: '2025–2026',
    description: 'Admin dashboard',
    labels: ['React', 'Node.js'],
    points: [
      'Developed an admin dashboard using React and Node.js.',
      'Established role-based access control and secure API integration.',
      'Improved database queries and streamlined admin workflows.',
    ],
    theme: 5,
  },
  {
    id: 'P6',
    name: 'SpaceMaster.io — MERN Full Stack Project',
    period: '2024',
    description: 'Public website and admin dashboard',
    labels: ['MERN', 'REST APIs', 'MongoDB'],
    points: [
      'Engineered end-to-end MERN application with public website and admin dashboard.',
      'Integrated secure REST APIs and optimized MongoDB queries.',
    ],
    theme: 6,
  },
];

/** Section header meta, derived from the data so it can never disagree with the cards. */
export const projectsMeta = (() => {
  const years = projects.flatMap((p) => p.period.split('–').map(Number));
  return `${projects.length} projects · ${Math.min(...years)}–${Math.max(...years)}`;
})();
