import type { ReactNode } from 'react';
import { ArrowUpRight } from './Icons';
import { VisuallyHidden } from './VisuallyHidden';

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  /** External links open in a new tab and say so to screen readers (PRD FR3). */
  external?: boolean;
  className?: string;
}

/** Button-styled link (DESIGN.md §12C/§12D): lift on hover, press 0.98, arrow nudge. */
export function ActionLink({ href, children, variant = 'ghost', external = false, className = '' }: ActionLinkProps) {
  const look =
    variant === 'primary'
      ? 'bg-accent text-ink-950 shadow-[0_10px_30px_-12px_rgb(76_141_255/0.8)] hover:bg-[#6a9fff]'
      : 'text-fg shadow-[inset_0_0_0_1px_var(--color-line-strong)] hover:bg-accent/10 hover:shadow-[inset_0_0_0_1px_var(--color-accent)]';
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`btn group inline-flex h-12 items-center justify-center gap-2 rounded-btn px-5 text-[0.9375rem] font-semibold transition-[background-color,box-shadow,transform] duration-hover ease-soft ${look} ${className}`}
    >
      {children}
      {external && (
        <>
          <ArrowUpRight />
          <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
        </>
      )}
    </a>
  );
}
