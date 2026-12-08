import { useLayoutEffect, useRef } from 'react';
import { contact } from '../../content/contact';
import { useSectionScroll } from '../../hooks/useSectionScroll';
import { navItems } from './navItems';

const ids = navItems.map((item) => item.id);

/**
 * STORY-007 top bar (DESIGN.md §6.1, §12C, §12D): sticky; transparent at the top and frosted with
 * a hairline border once scrolled; PN mark; five section links; Email button; a 2 px accent
 * scroll-progress line. The current section gets `aria-current="location"`, a soft pill that
 * slides between links and an underline (not colour alone). Phones: the links sit in a second,
 * horizontally scrollable row (no hamburger), and the current link is kept in view.
 * Phones: the two-row bar is always frosted so the strip stays readable over the hero.
 * Without JavaScript the links are plain anchors and the bar is always solid.
 */
export function Header() {
  const progressRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const { active, scrolled } = useSectionScroll(ids, progressRef);

  useLayoutEffect(() => {
    const place = (smoothStrip: boolean) => {
      const pill = pillRef.current;
      const strip = stripRef.current;
      const link = active ? linkRefs.current.get(active) : undefined;
      if (!pill || !strip) return;
      if (!link) {
        pill.style.opacity = '0';
        return;
      }
      pill.style.opacity = '1';
      pill.style.width = `${link.offsetWidth}px`;
      pill.style.transform = `translate(${link.offsetLeft}px, -50%)`;
      // Phones: keep the current link visible inside the scrollable strip (never scrolls the page).
      if (strip.scrollWidth > strip.clientWidth + 1) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const left = link.offsetLeft - (strip.clientWidth - link.offsetWidth) / 2;
        strip.scrollTo({ left: Math.max(0, left), behavior: smoothStrip && !reduce ? 'smooth' : 'auto' });
      }
    };
    place(true);
    const onResize = () => place(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active]);

  return (
    <header
      data-scrolled={scrolled ? '' : undefined}
      className="site-header print-hide sticky top-0 z-40 border-b border-transparent max-md:border-line max-md:bg-ink-950/85 max-md:backdrop-blur-md transition-[background-color,border-color] duration-hover ease-soft data-[scrolled]:border-line data-[scrolled]:bg-ink-800/85 data-[scrolled]:backdrop-blur-md"
    >
      <div
        ref={progressRef}
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent"
      />
      <div className="mx-auto grid max-w-[1280px] grid-cols-[auto_1fr_auto] grid-rows-[4rem_3rem] items-center px-5 [grid-template-areas:'logo_._email'_'nav_nav_nav'] sm:px-8 md:grid-rows-[4rem] md:gap-6 md:[grid-template-areas:'logo_nav_email'] lg:px-14">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 rounded-btn text-fg no-underline [grid-area:logo]"
          aria-label="Pushpalatha N, back to top"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-btn bg-accent font-mono text-sm font-bold text-ink-950 transition-transform duration-hover ease-soft group-hover:-rotate-6"
          >
            PN
          </span>
        </a>

        <nav aria-label="Sections" className="min-w-0 [grid-area:nav] md:justify-self-center">
          <div
            ref={stripRef}
            className="nav-strip relative -mx-5 overflow-x-auto px-5 [mask-image:linear-gradient(to_right,#000_82%,transparent)] [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:overflow-visible md:px-0 md:[mask-image:none] [&::-webkit-scrollbar]:hidden"
          >
            <span
              ref={pillRef}
              aria-hidden="true"
              className="nav-pill pointer-events-none absolute left-0 top-1/2 h-9 rounded-full bg-accent/12 opacity-0 shadow-[inset_0_0_0_1px_rgb(76_141_255/0.3)] motion-safe:transition-[transform,width,opacity] motion-safe:duration-hover motion-safe:ease-soft"
            />
            {/* Not positioned: link offsets are measured from the strip, the same box the pill uses. */}
            <ul className="flex w-max items-center gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    ref={(el) => {
                      if (el) linkRefs.current.set(item.id, el);
                      else linkRefs.current.delete(item.id);
                    }}
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'location' : undefined}
                    className="nav-link relative inline-flex h-11 items-center whitespace-nowrap rounded-full px-3.5 text-[0.9375rem] font-medium text-fg-muted transition-colors duration-hover hover:text-fg after:absolute after:inset-x-3.5 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent aria-[current=location]:text-white aria-[current=location]:after:scale-x-100 motion-safe:after:transition-transform motion-safe:after:duration-hover"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <a
          href={`mailto:${contact.email}`}
          className="btn inline-flex h-12 items-center justify-center rounded-btn bg-accent px-4 text-[0.9375rem] font-semibold text-ink-950 transition-[background-color,transform] duration-hover ease-soft [grid-area:email] hover:bg-[#6a9fff] md:h-11"
        >
          Email
        </a>
      </div>
    </header>
  );
}
