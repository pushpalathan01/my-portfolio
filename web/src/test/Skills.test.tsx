// STORY-005: the four skill groups equal the S1 CV list recorded in the story, word for word.
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import story from '../../../stories/STORY-005-scan-technical-skills.md?raw';
import { skills } from '../content/skills';
import { SkillsSection } from '../components/skills/SkillsSection';

afterEach(cleanup);

// "a, b (c, d), e" -> ["a", "b (c, d)", "e"]: commas inside parentheses stay in the item.
const splitItems = (s: string) => s.split(/,\s*(?![^()]*\))/).map((x) => x.trim());
const cvList = story
  .split('- CV list (S1):\n')[1]!
  .split('\n')
  .filter((l) => l.startsWith('  - '))
  .map((l) => {
    const [name, rest] = l.replace('  - ', '').split(/: (.*)/s);
    return { name, items: splitItems(rest!) };
  });

describe('skills (BRD C10, S1)', () => {
  it('four groups in CV order, items word for word', () => {
    expect(cvList.map((g) => g.name)).toEqual(['Frontend', 'Backend', 'Database', 'DevOps & Tools']);
    expect(skills.map((g) => ({ name: g.name, items: [...g.items] }))).toEqual(cvList);
  });

  it('renders every group and item, with no proficiency indicators', () => {
    const { container } = render(<SkillsSection />);
    const section = screen.getByRole('region', { name: 'Skills' });
    expect(within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(cvList.map((g) => g.name));
    for (const g of cvList) {
      const list = within(section).getByRole('list', { name: `${g.name} skills` });
      expect(within(list).getAllByRole('listitem').map((li) => li.textContent)).toEqual(g.items);
    }
    expect(container.querySelector('progress, meter, [role="progressbar"], [role="meter"]')).toBeNull();
    expect(section.textContent).not.toMatch(/%|★|☆|expert|advanced|intermediate|beginner|proficien/i);
  });
});
