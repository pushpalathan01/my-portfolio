// Technical skills (BRD C10), word for word from the S1 CV, in CV order. No proficiency levels.

export interface SkillGroup {
  name: string;
  items: readonly string[];
}

export const skills: readonly SkillGroup[] = [
  {
    name: 'Frontend',
    items: ['React.js (Hooks, Context API)', 'Redux', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'PrimeReact', 'Next.js', 'React Native (Expo)'],
  },
  {
    name: 'Backend',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT & OAuth authentication', 'GraphQL', 'Third-party API integration'],
  },
  {
    name: 'Database',
    items: ['MongoDB', 'Mongoose', 'Aggregation Pipelines', 'Schema Design', 'MySQL'],
  },
  {
    name: 'DevOps & Tools',
    items: ['Git', 'GitHub', 'CI/CD (GitHub Actions, CircleCI)', 'AWS (EC2, S3, Lambda)', 'Postman', 'Jest'],
  },
];
