import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon } from '../ui/Icons';

type State = 'idle' | 'copied' | 'manual';

/**
 * "Copy" next to the email (PRD FR13, STORY-002 AC3–AC5). Hidden without JavaScript
 * (`js-only`), so the plain mailto link remains. If the clipboard is blocked, the
 * address is selected on screen and a hint asks the visitor to copy it manually.
 */
export function CopyEmail({ email, targetId }: { email: string; targetId: string }) {
  const [state, setState] = useState<State>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      setState('copied');
      timer.current = window.setTimeout(() => setState('idle'), 2000);
    } catch {
      const target = document.getElementById(targetId);
      if (target) {
        const range = document.createRange();
        range.selectNodeContents(target);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setState('manual');
    }
  }

  return (
    <span className="js-only print-hide inline-flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={copy}
        className="btn inline-flex h-10 items-center gap-2 rounded-btn px-3.5 text-sm font-semibold text-fg shadow-[inset_0_0_0_1px_var(--color-line-strong)] transition-[background-color,box-shadow,transform] duration-hover ease-soft hover:bg-accent/10 hover:shadow-[inset_0_0_0_1px_var(--color-accent)]"
      >
        <span className={`grid place-items-center transition-transform duration-hover ease-soft ${state === 'copied' ? 'text-accent-text' : ''}`}>
          {state === 'copied' ? <CheckIcon /> : <CopyIcon />}
        </span>
        <span>{state === 'copied' ? 'Copied' : 'Copy'}</span>
      </button>
      {/* Announced to screen readers; also visible for the manual fallback. */}
      <span role="status" aria-live="polite" className={state === 'manual' ? 'text-sm text-fg-muted' : 'sr-only'}>
        {state === 'copied' ? 'Email address copied' : state === 'manual' ? 'Copying is blocked here. The address is selected: copy it manually.' : ''}
      </span>
    </span>
  );
}
