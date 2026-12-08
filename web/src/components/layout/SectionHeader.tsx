import { Reveal } from '../ui/Reveal';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  titleId: string;
  meta?: string;
}

/** Index rule, h2 and meta line (DESIGN.md §12A/§12C). The index rule is decorative. */
export function SectionHeader({ index, label, title, titleId, meta }: SectionHeaderProps) {
  return (
    <Reveal as="header" className="mb-12 grid gap-3">
      <p
        aria-hidden="true"
        className="sec-rule eyebrow flex items-center gap-3.5 text-accent-text after:h-px after:flex-1 after:bg-gradient-to-r after:from-accent/45 after:to-transparent print:text-black print:after:hidden"
      >
        {index} · {label}
      </p>
      <h2 id={titleId} className="sec-title text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white print:text-black">
        {title}
      </h2>
      {meta && <p className="sec-meta font-mono text-[0.9375rem] text-fg-muted print:text-black">{meta}</p>}
    </Reveal>
  );
}
