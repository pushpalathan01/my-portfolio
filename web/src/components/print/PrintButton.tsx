import { PrintIcon } from '../ui/Icons';

/**
 * STORY-008: opens the browser's print dialog (same output as Ctrl/Cmd+P). It needs JavaScript,
 * so it is hidden without it (`js-only`), and it never prints (`print-hide`).
 */
export function PrintButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`print-button js-only print-hide btn group inline-flex h-12 font-sans tracking-normal items-center justify-center gap-2 rounded-btn px-5 text-[0.9375rem] font-semibold text-fg shadow-[inset_0_0_0_1px_var(--color-line-strong)] transition-[background-color,box-shadow,transform] duration-hover ease-soft hover:bg-accent/10 hover:shadow-[inset_0_0_0_1px_var(--color-accent)] ${className}`}
    >
      <PrintIcon />
      Print / Save as PDF
    </button>
  );
}
