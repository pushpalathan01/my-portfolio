// STORY-006: Education equals BRD C11 (§15.3) and the course equals C12; no course link.
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import brd from '../../../BRD.md?raw';
import { courses, education } from '../content/education';
import { EducationSection } from '../components/education/EducationSection';

afterEach(cleanup);

describe('education (BRD C11, C12)', () => {
  it('degree line equals BRD §15.3', () => {
    const line = brd.split('**Education (C11):** ')[1]!.split('\n')[0];
    expect(`${education.degree}, ${education.institution}, ${education.dates}, ${education.scoreLabel} ${education.score}`).toBe(line);
  });

  it('degree bullet equals BRD §15.3 word for word', () => {
    const quote = brd.split('**Education (C11):** ')[1]!.split('\n> ')[1]!.split('\n')[0];
    expect(education.points).toEqual([quote]);
  });

  it('course equals C12', () => {
    const c12 = brd.split('\n').find((l) => l.startsWith('| C12 |'))!;
    expect(c12).toContain('MERN Stack Development Course, Streakify.in (2023)');
    expect(courses).toEqual(['MERN Stack Development Course – Streakify.in (2023)']);
  });

  it('renders the facts, "CGPA 9.4", and no links', () => {
    render(<EducationSection />);
    const section = screen.getByRole('region', { name: 'Education' });
    expect(within(section).getByRole('heading', { level: 3, name: education.degree })).toBeTruthy();
    expect(section.textContent).toContain(education.institution);
    expect(section.textContent).toContain('2020–2023');
    expect(section.querySelector('.edu-score')!.textContent).toBe('CGPA 9.4');
    const point = within(section).getByRole('list', { name: 'Highlights from the degree' });
    expect(within(point).getAllByRole('listitem').map((li) => li.textContent)).toEqual([...education.points]);
    expect(section.querySelector('.edu-course')!.textContent).toBe(courses[0]);
    expect(within(section).queryAllByRole('link')).toHaveLength(0);
  });
});
