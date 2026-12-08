import { skills } from '../../content/skills';
import { SectionHeader } from '../layout/SectionHeader';
import { Reveal } from '../ui/Reveal';

/**
 * STORY-005 Skills (PRD FR5, DESIGN.md §12D): four panels (4 across on desktop, 2 × 2 on
 * tablet, 1 column on phones), each with a mono heading, a thin accent line and the CV skills
 * as outline chips. No proficiency levels, percentages, stars or bars.
 */
export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-16 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
        <SectionHeader index="04" label="Skills" title="Skills" titleId="skills-title" />
        <ul className="skills-grid grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 lg:gap-5">
          {skills.map((group, i) => (
            <Reveal
              as="li"
              key={group.name}
              delay={i * 60}
              className="skill-group print-plain relative rounded-panel bg-ink-900 p-6 shadow-[inset_0_0_0_1px_var(--color-line)] transition-shadow duration-[var(--duration-hover)] hover:shadow-[inset_0_0_0_1px_var(--color-line-strong)] break-inside-avoid"
            >
              <h3 className="skill-group__name eyebrow text-accent-text print:text-black">{group.name}</h3>
              <div aria-hidden="true" className="mt-3 h-px w-10 bg-accent print:bg-black" />
              <ul aria-label={`${group.name} skills`} className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="skill-chip rounded-full px-3 py-1.5 text-[0.875rem] leading-tight text-fg shadow-[inset_0_0_0_1px_var(--color-line-strong)] transition-[background-color,box-shadow,color] duration-[var(--duration-hover)] hover:bg-accent/10 hover:text-white hover:shadow-[inset_0_0_0_1px_rgb(76_141_255/0.5)] print:text-black print:shadow-[inset_0_0_0_1px_#8a9099]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
