// Education (BRD C11, §15.3) and course (C12), word for word. The course has no link:
// no URL has been supplied (C12 "Course link: TBD").

export const education = {
  degree: 'Bachelor of Computer Applications (BCA)',
  institution: 'Koshys Institute of Management Studies',
  dates: '2020–2023',
  scoreLabel: 'CGPA',
  score: '9.4',
  /** The S1 bullet under the degree, word for word (owner instruction, 2026-12-06). */
  points: ['Delivered multiple full-stack projects using industry best practices and strengthened expertise in web development.'],
} as const;

export const courses = ['MERN Stack Development Course – Streakify.in (2023)'] as const;
