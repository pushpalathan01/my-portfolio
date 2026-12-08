import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { PointText } from '../components/projects/PointText';

describe('PointText', () => {
  it('keeps the CV wording on screen and reads "~" as "approximately"', () => {
    const text = 'Improved Node.js APIs and MongoDB queries, boosting response speed by ~40–60%.';
    const { container } = render(<p><PointText text={text} /></p>);
    const p = container.querySelector('p')!;
    const visible = [...p.querySelectorAll('.sr-only')].reduce((t, el) => t.replace(el.textContent!, ''), p.textContent!);
    expect(visible).toBe(text);
    const spoken = [...p.querySelectorAll('[aria-hidden="true"]')].reduce((t, el) => t.replace(el.textContent!, ''), p.textContent!);
    expect(spoken).toBe('Improved Node.js APIs and MongoDB queries, boosting response speed by approximately 40–60%.');
    expect(p.querySelector('strong')!.className).toContain('text-accent-text');
  });

  it('leaves points without figures unchanged', () => {
    const text = 'Managed API design, authentication, and performance tuning.';
    const { container } = render(<p><PointText text={text} /></p>);
    expect(container.textContent).toBe(text);
    expect(container.querySelector('strong')).toBeNull();
  });
});
