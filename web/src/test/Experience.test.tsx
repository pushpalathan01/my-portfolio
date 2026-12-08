// STORY-003: Experience equals BRD C5–C8 / §15.3 word for word; metrics emphasised; never "Present".
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import brd from '../../../BRD.md?raw';
import { experience } from '../content/experience';
import { ExperienceSection } from '../components/experience/ExperienceSection';

afterEach(cleanup);

const section153 = brd.slice(brd.indexOf('**Experience (C5–C8):**'));
const brdPoints = section153
  .split('\n')
  .filter((l) => /^\d\. /.test(l))
  .slice(0, 8)
  .map((l) => l.replace(/^\d\. /, ''));

describe('experience content (BRD C5–C8, §15.3)', () => {
  it('header line equals the BRD', () => {
    const header = section153.split('\n')[0]!.replace('**Experience (C5–C8):** ', '');
    expect(`${experience.title}, ${experience.employer}, ${experience.location}, ${experience.dates}`).toBe(header);
  });

  it('the 8 points equal the BRD, in order', () => {
    expect(brdPoints).toHaveLength(8);
    expect(experience.points).toEqual(brdPoints);
  });
});

describe('ExperienceSection', () => {
  it('renders the role, dates before title, all points, and emphasises the metrics', () => {
    const { container } = render(<ExperienceSection />);
    const section = screen.getByRole('region', { name: 'Experience' });
    expect(within(section).getByRole('heading', { level: 3, name: 'Full Stack Engineer' })).toBeTruthy();
    const items = within(section).getAllByRole('listitem').map((li) => li.textContent);
    expect(items).toEqual(brdPoints);
    const strong = [...container.querySelectorAll('strong')].map((s) => s.textContent);
    expect(strong).toEqual(['8+', '30–40%']);
    const dates = container.querySelector('.exp-dates')!;
    const title = container.querySelector('.exp-title')!;
    expect(dates.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(section.textContent).not.toMatch(/present|current/i);
  });
});
