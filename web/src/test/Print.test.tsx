// STORY-008: the Print button opens the print dialog; the print-only contact line shows each URL.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { PrintButton } from '../components/print/PrintButton';
import { PrintContactLine } from '../components/print/PrintContactLine';
import { contact } from '../content/contact';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('PrintButton', () => {
  it('calls window.print and is screen-only', () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    render(<PrintButton />);
    const button = screen.getByRole('button', { name: 'Print / Save as PDF' });
    fireEvent.click(button);
    expect(print).toHaveBeenCalledTimes(1);
    expect(button.className).toContain('js-only');
    expect(button.className).toContain('print-hide');
  });
});

describe('PrintContactLine', () => {
  it('prints the email and both profile URLs, and no phone number', () => {
    const { container } = render(<PrintContactLine />);
    const text = container.textContent!;
    expect(text).toContain(contact.email);
    expect(text).toContain('LinkedIn (linkedin.com/in/pushpalatha-n-909841450)');
    expect(text).toContain('GitHub (github.com/pushpalathan01)');
    expect(text).not.toMatch(/\+?\d[\d\s-]{8,}\d/);
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual([`mailto:${contact.email}`, contact.linkedin, contact.github]);
  });
});
