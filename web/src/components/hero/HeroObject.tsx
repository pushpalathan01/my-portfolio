import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * DESIGN.md §12D (Q20): an abstract stack of translucent planes, CSS 3D only.
 * Decorative (aria-hidden). Turns slowly via CSS; tilts towards the pointer on fine
 * pointers. The turn pauses when the hero is off screen or the tab is hidden, and
 * everything is static under prefers-reduced-motion.
 */
export function HeroObject({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest('section');
    if (!el || !hero) return;

    // Pause continuous motion off screen or in a hidden tab (motion budget).
    let onScreen = true;
    const sync = () => {
      if (onScreen && !document.hidden) hero.removeAttribute('data-paused');
      else hero.setAttribute('data-paused', '');
    };
    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver((entries) => {
          onScreen = entries.some((e) => e.isIntersecting);
          sync();
        });
    observer?.observe(hero);
    document.addEventListener('visibilitychange', sync);

    // Gentle pointer tilt (±5°), fine pointers only, never with reduced motion.
    let frame = 0;
    const tilt = el.querySelector<HTMLElement>('.hero-object__tilt');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        tilt?.style.setProperty('--rx', `${(58 - y * 10).toFixed(2)}deg`);
        tilt?.style.setProperty('--rz', `${(-40 + x * 10).toFixed(2)}deg`);
      });
    };
    const tilting = !reduceMotion && finePointer && !!tilt;
    if (tilting) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      if (tilting) window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  return (
    <div ref={ref} aria-hidden="true" className={`hero-object relative ${className}`}>
      <div className="hero-object__tilt left-[72%] [--scale:0.42] lg:left-1/2 lg:[--scale:1]">
        <div className="hero-object__spin">
          <div className="plane" />
          <div className="plane" />
          <div className="plane" />
          <span className="node" style={{ left: -5, top: -5, ['--z' as string]: '140px' }} />
          <span className="node" style={{ right: -5, bottom: -5, ['--z' as string]: '70px' }} />
          <span className="node" style={{ right: -5, top: -5, ['--z' as string]: '0px' }} />
        </div>
      </div>
    </div>
  );
}
