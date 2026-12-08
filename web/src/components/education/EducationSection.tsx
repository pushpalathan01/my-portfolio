import { courses, education } from '../../content/education';
import { SectionHeader } from '../layout/SectionHeader';
import { Reveal } from '../ui/Reveal';

const panel =
  'edu-panel print-plain relative isolate overflow-hidden rounded-card bg-ink-900 p-6 shadow-[inset_0_0_0_1px_var(--color-line)] sm:p-10 break-inside-avoid';

/**
 * STORY-006 Education (PRD FR7, DESIGN.md §12D): two panels, stacked on phones and side by
 * side from 768 px. The degree shows its CV bullet and "CGPA 9.4" with the figure large; the course is plain
 * text until the owner supplies a URL.
 */
export function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-16 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
        <SectionHeader index="05" label="Education" title="Education" titleId="education-title" />
        <div className="edu-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          <Reveal className={panel}>
            <div aria-hidden="true" className="accent-glow absolute -right-48 -top-56 -z-10 size-[460px] rounded-full" />
            <p className="eyebrow text-fg-dim print:text-black">Degree</p>
            <p className="edu-dates mt-5 inline-flex rounded-full bg-accent/10 px-3 py-1 font-mono text-[0.8125rem] text-accent-text shadow-[inset_0_0_0_1px_rgb(76_141_255/0.35)] print:bg-transparent print:text-black print:shadow-none">
              {education.dates}
            </p>
            <h3 className="edu-degree mt-4 text-[clamp(1.375rem,2.6vw,1.75rem)] font-extrabold leading-tight tracking-[-0.02em] text-white print:text-black">
              {education.degree}
            </h3>
            <p className="edu-institution mt-2 text-[1.0625rem] font-semibold text-fg print:text-black">{education.institution}</p>
            <ul aria-label="Highlights from the degree" className="edu-points mt-5 grid gap-2">
              {education.points.map((point) => (
                <li key={point} className="edu-point bullet relative pl-5 leading-[1.7] text-fg-muted print:text-black">
                  {point}
                </li>
              ))}
            </ul>
            <p className="edu-score mt-8 flex items-baseline gap-3 border-t border-line pt-6 print:border-black/30">
              <span className="font-mono text-[0.8125rem] uppercase tracking-[0.14em] text-fg-muted print:text-black">{education.scoreLabel}</span>{' '}
              <span className="text-[clamp(2.5rem,5vw,3.25rem)] font-extrabold leading-none tracking-[-0.03em] text-accent-text print:text-black">
                {education.score}
              </span>
            </p>
          </Reveal>

          <Reveal className={panel} delay={60}>
            <h3 className="eyebrow text-fg-dim print:text-black">Courses</h3>
            <ul className="edu-courses mt-5 grid gap-3">
              {courses.map((course) => (
                <li key={course} className="edu-course text-[clamp(1.125rem,2vw,1.375rem)] font-semibold leading-snug text-white print:text-black">
                  {course}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
