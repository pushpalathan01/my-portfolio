import type { CSSProperties } from 'react';
import { profile } from '../../content/profile';
import { HeroObject } from './HeroObject';
import { PrintContactLine } from '../print/PrintContactLine';
import { contact } from '../../content/contact';
import { ActionLink } from '../ui/ActionLink';

const step = (i: number) => ({ '--i': i }) as CSSProperties;

// Desktop positions of the floating highlights around the 3D object (§12D, Q22).
const floatAt = ['lg:left-[2%] lg:top-[14%]', 'lg:right-0 lg:top-[46%]', 'lg:left-[8%] lg:bottom-[8%]'];

/**
 * STORY-001 hero in the §12D design: full viewport height from 1024 px (Q22),
 * location, name, role headline, full CV summary, the Q18 highlights, the CSS 3D
 * object (Q20) and "At a glance" as a dashboard strip. No photo (Q10).
 * Actions (STORY-002): under the roles on phones (DESIGN.md §4, so they are in the
 * first screen), after the summary from 1024 px.
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-name" className="relative isolate mt-[calc(var(--header-h)*-1)] overflow-hidden pt-[var(--header-h)] lg:flex lg:min-h-svh lg:flex-col">
      <div aria-hidden="true" className="blueprint absolute inset-0 -z-20" />
      <div aria-hidden="true" className="accent-glow print-hide absolute -right-64 -top-72 -z-10 size-[900px] rounded-full" />

      <div className="mx-auto grid w-full max-w-[1280px] flex-1 items-center px-5 pt-10 [grid-template-areas:'object'_'text'_'highlights'] sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-x-12 lg:px-14 lg:pt-6 lg:[grid-template-areas:'text_stage']">
        <div className="flex flex-col [grid-area:text]">
          <p className="hero__eyebrow enter eyebrow inline-flex items-center gap-2.5 text-accent-text" style={step(0)}>
            <span aria-hidden="true" className="print-hide size-2 rounded-full bg-accent shadow-[0_0_0_4px_rgb(76_141_255/0.18)]" />
            {profile.location}
          </p>

          <h1
            id="hero-name"
            className="hero__name enter mt-4 text-[clamp(2.5rem,7.2vw,6rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-white lg:mt-5 print:text-black"
            style={step(1)}
          >
            {`${profile.name.given} `}
            <span className="text-accent">{profile.name.initial}</span>
          </h1>

          {/* Role headline (C3). One role per line on phones; "|" separators are decorative. */}
          <ul
            aria-label="Professional roles"
            className="roles hero__roles enter mt-6 text-[clamp(1.0625rem,1.7vw,1.375rem)] font-medium leading-normal text-fg sm:flex sm:flex-wrap print:text-black"
            style={step(2)}
          >
            {profile.roles.map((role, i) => (
              <li key={role}>
                {role}
                {i < profile.roles.length - 1 && (
                  <span aria-hidden="true" className="roles__sep mx-[0.55em] hidden font-normal text-accent sm:inline">
                    |
                  </span>
                )}
              </li>
            ))}
          </ul>

          <PrintContactLine />

          <div className="hero-actions enter print-hide order-2 mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap lg:order-3 lg:mt-8" style={step(3)}>
            <ActionLink href={`mailto:${contact.email}`} variant="primary" className="col-span-2 sm:col-span-1">
              Email me
            </ActionLink>
            <ActionLink href={contact.linkedin} external>LinkedIn</ActionLink>
            <ActionLink href={contact.github} external>GitHub</ActionLink>
          </div>

          <p className="hero__summary enter order-3 mt-5 max-w-[62ch] text-[1.0625rem] leading-[1.75] text-fg-muted print:text-black lg:order-2" style={step(3)}>
            {profile.summary}
          </p>
        </div>

        {/* Q18 highlights: chips under the summary on smaller screens, floating tiles around the object on desktop. */}
        <ul
          aria-label="Highlights"
          className="hero-highlights print-hide enter relative z-10 mt-6 flex flex-wrap gap-2 [grid-area:highlights] lg:mt-0 lg:block lg:h-[520px] lg:[grid-area:stage]"
          style={step(4)}
        >
          {profile.highlights.map((h, i) => (
            <li
              key={h}
              className={`highlight print-plain inline-flex items-center gap-2.5 rounded-panel px-3.5 py-2 text-sm font-semibold text-white lg:absolute ${floatAt[i]}`}
              style={step(i)}
            >
              <span aria-hidden="true" className="print-hide size-1.5 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>

        <HeroObject className="enter mt-12 h-[130px] [grid-area:object] md:mt-0 lg:h-[520px] lg:[grid-area:stage]" />
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 sm:px-8 lg:px-14 lg:pb-6">
        <section
          aria-labelledby="glance-title"
          className="glance enter print-hide mt-10 grid overflow-hidden rounded-[16px] bg-ink-900/70 shadow-[inset_0_0_0_1px_var(--color-line)] backdrop-blur-md lg:mt-8 lg:grid-cols-[150px_1fr]"
          style={step(5)}
        >
          <h2 id="glance-title" className="eyebrow px-5 pt-4 text-accent-text lg:border-r lg:border-line lg:py-6">
            At a glance
          </h2>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-[0.7fr_1.6fr_1.2fr_0.8fr]">
            {profile.glance.map((row) => (
              <div key={row.term} className="glance__row grid content-start gap-1 border-t border-line px-5 pb-4 pt-3.5 lg:border-l lg:border-t-0 lg:py-5 lg:first:border-l-0">
                <dt className="font-mono text-[0.6875rem] uppercase leading-relaxed tracking-[0.14em] text-fg-dim">{row.term}</dt>
                <dd className="text-[0.9375rem] font-semibold leading-snug text-white">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <p className="print-hide mt-4 hidden justify-center lg:flex">
          <a href="#projects" className="eyebrow rounded px-2 py-1 text-fg-dim transition-colors duration-hover hover:text-accent-text">
            Selected projects <span aria-hidden="true">↓</span>
          </a>
        </p>
      </div>
    </section>
  );
}
