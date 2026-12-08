import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react';
import { useReducedMotion } from 'motion/react';

type RevealTag = 'div' | 'li' | 'header';

interface RevealProps {
  as?: RevealTag;
  /** Stagger in ms (DESIGN.md §12C: cards 60 ms apart). */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Fade + 16 px rise, once, when the element scrolls into view (DESIGN.md §12C).
 *
 * Safe by construction: the hidden state exists only in CSS, under
 * `prefers-reduced-motion: no-preference` and after main.tsx has added `html.js`.
 * The prerendered HTML is therefore fully visible with JavaScript off, in print,
 * and with reduced motion on. With reduced motion no observer is created at all.
 */
export function Reveal({ as = 'div', delay = 0, className, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (reduceMotion || shown || !el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduceMotion, shown]);

  const Tag = as as 'div';
  const style = delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined;
  return (
    <Tag
      ref={ref as Ref<HTMLDivElement>}
      data-reveal=""
      data-shown={shown || reduceMotion ? '' : undefined}
      className={className}
      style={style}
    >
      {children}
    </Tag>
  );
}
