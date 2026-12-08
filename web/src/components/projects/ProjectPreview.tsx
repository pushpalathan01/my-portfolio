import type { ProjectTheme } from '../../content/projects';
import { VisuallyHidden } from '../ui/VisuallyHidden';
import { ProjectComposition } from './ProjectComposition';

/**
 * Decorative preview (DESIGN.md §12D): navy panel, perspective floor grid, the
 * project's own abstract 3D composition, number and period. The composition and
 * number are hidden from screen readers and from print; the period is not.
 */
export function ProjectPreview({ number, period, variant }: { number: string; period: string; variant: ProjectTheme }) {
  return (
    <div className="pprev relative isolate h-[260px] overflow-hidden">
      <p className="pprev__top absolute inset-x-6 top-[18px] z-[3] flex justify-between gap-4 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white lg:inset-x-7">
        <span aria-hidden="true" className="rounded-full bg-ink-950/75 px-2.5 py-1 shadow-[inset_0_0_0_1px_var(--color-line-strong)]">
          Project {number}
        </span>
        <span className="rounded-full bg-ink-950/75 px-2.5 py-1 shadow-[inset_0_0_0_1px_var(--color-line-strong)]">
          <VisuallyHidden>Period: </VisuallyHidden>
          {period}
        </span>
      </p>
      <div aria-hidden="true" className="contents">
        <ProjectComposition variant={variant} />
      </div>
      <p
        aria-hidden="true"
        className="pprev__num print-hide absolute bottom-3.5 left-6 z-[3] font-mono text-[3.5rem] font-bold leading-none tracking-[-0.05em] text-white/90 lg:left-7"
      >
        {number}
      </p>
    </div>
  );
}
