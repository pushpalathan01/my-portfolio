// STORY-007: top-bar links in page order, no About, plain anchors (work without JavaScript).
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { Header } from '../components/layout/Header';
import { navItems } from '../components/layout/navItems';
import { renderToString } from 'react-dom/server';
import { App } from '../App';

afterEach(cleanup);

describe('Header navigation', () => {
  it('links to Projects, Experience, Skills, Education, Contact in that order', () => {
    render(<Header />);
    const nav = screen.getByRole('navigation', { name: 'Sections' });
    const links = within(nav).getAllByRole('link');
    expect(links.map((a) => a.textContent)).toEqual(['Projects', 'Experience', 'Skills', 'Education', 'Contact']);
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['#projects', '#experience', '#skills', '#education', '#contact']);
    expect(within(nav).queryByText(/about/i)).toBeNull();
    expect(screen.queryByRole('button')).toBeNull(); // no hamburger
  });

  it('every nav target exists on the page, in the same order as the sections', () => {
    // Static render, as the build's prerender does (no effects run).
    const container = document.createElement('div');
    container.innerHTML = renderToString(<App />);
    const sectionIds = [...container.querySelectorAll('main > section')].map((s) => s.id).filter((id) => id !== 'top');
    expect(sectionIds).toEqual(navItems.map((i) => i.id));
  });
});
