import { experience } from '../../content/experience';
import { SectionHeader } from '../layout/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { MetricText } from './MetricText';

/**
 * STORY-003 Experience (PRD FR6, DESIGN.md §12D): one wide panel. Left: the dates pill above
 * the role, employer and location. Right: the 8 CV points on a vertical timeline rail.
 * A past role, so no "Present" and nothing described as current (BR-R9).
 */
export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
        <SectionHeader index="03" label="Experience" title="Experience" titleId="experience-title" />
        <Reveal className="exp-panel print-plain relative isolate overflow-hidden rounded-card bg-ink-900 p-6 shadow-[inset_0_0_0_1px_var(--color-line)] sm:p-10 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-14 lg:p-14">
          <div aria-hidden="true" className="accent-glow absolute -left-56 -top-64 -z-10 size-[560px] rounded-full" />
          <div className="exp-role">
            <p className="exp-dates inline-flex rounded-full bg-accent/10 px-3 py-1 font-mono text-[0.8125rem] text-accent-text shadow-[inset_0_0_0_1px_rgb(76_141_255/0.35)] print:bg-transparent print:text-black print:shadow-none">
              {experience.dates}
            </p>
            <h3 className="exp-title mt-4 text-[clamp(1.5rem,3vw,2rem)] font-extrabold leading-tight tracking-[-0.025em] text-white print:text-black">
              {experience.title}
            </h3>
            <p className="exp-employer mt-2 text-[1.0625rem] font-semibold text-fg print:text-black">{experience.employer}</p>
            <p className="exp-location mt-1 font-mono text-[0.8125rem] text-fg-muted print:text-black">{experience.location}</p>
          </div>

          <ul
            aria-label={`Achievements as ${experience.title}`}
            className="exp-points relative mt-8 grid gap-5 pl-7 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-gradient-to-b before:from-accent/70 before:via-accent/30 before:to-transparent lg:mt-1 print:before:bg-none print:before:bg-black/30"
          >
            {experience.points.map((point) => (
              <li
                key={point}
                className="exp-point relative leading-[1.7] text-fg-muted before:absolute before:-left-7 before:top-[0.62em] before:size-[11px] before:rounded-full before:bg-ink-900 before:shadow-[inset_0_0_0_2px_var(--color-accent)] print:text-black print:before:shadow-[inset_0_0_0_2px_#000]"
              >
                <MetricText text={point} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
