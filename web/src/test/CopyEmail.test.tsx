import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { CopyEmail } from '../components/contact/CopyEmail';

const EMAIL = 'pushpalatha6000@gmail.com';
const setup = () =>
  render(
    <p>
      <a id="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <CopyEmail email={EMAIL} targetId="mail" />
    </p>,
  );
const setClipboard = (writeText?: (t: string) => Promise<void>) =>
  Object.defineProperty(navigator, 'clipboard', { value: writeText ? { writeText } : undefined, configurable: true });

afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('CopyEmail (STORY-002 AC3, AC4)', () => {
  it('copies exactly the address, shows and announces "Copied", then reverts after ~2 s', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard(writeText);
    setup();
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Copy' })));
    expect(writeText).toHaveBeenCalledWith(EMAIL);
    expect(screen.getByRole('button', { name: 'Copied' })).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('Email address copied');
    await act(async () => vi.advanceTimersByTime(2000));
    expect(screen.getByRole('button', { name: 'Copy' })).toBeTruthy();
  });

  it('when the clipboard is blocked, selects the address and asks to copy it manually', async () => {
    setClipboard(vi.fn().mockRejectedValue(new Error('denied')));
    setup();
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Copy' })));
    expect(window.getSelection()?.toString()).toBe(EMAIL);
    expect(screen.getByRole('status').textContent).toMatch(/copy it manually/);
  });

  it('falls back the same way when there is no clipboard API', async () => {
    setClipboard(undefined);
    setup();
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Copy' })));
    expect(window.getSelection()?.toString()).toBe(EMAIL);
  });
});
