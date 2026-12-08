import { useEffect, useState, type RefObject } from 'react';

/**
 * One passive, rAF-throttled scroll listener for the top bar (STORY-007):
 * - `active`: the section whose top has passed 35% of the viewport (the last one at the page end);
 *   null while the hero is in view.
 * - `scrolled`: true once the page has moved, for the frosted bar.
 * - writes the scroll-progress line's scaleX straight to the element (no re-render per frame).
 */
export function useSectionScroll(ids: readonly string[], progressRef: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 8);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (max > 0 && y >= max - 2 && ids.length) current = ids[ids.length - 1]!;
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids, progressRef]);

  return { active, scrolled };
}
