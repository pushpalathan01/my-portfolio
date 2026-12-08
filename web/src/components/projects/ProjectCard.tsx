import type { PointerEvent } from 'react';
import { useReducedMotion } from 'motion/react';
import type { Project } from '../../content/projects';
import { ProjectPreview } from './ProjectPreview';
import { PointText } from './PointText';

/**
 * One CV project (DESIGN.md §12D, Q21). Text comes only from src/content/projects.ts.
 * No links or images: none have been supplied.
 */
export function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();
  const number = project.id.slice(1).padStart(2, '0');
  const titleId = `${project.id.toLowerCase()}-title`;

  // Restrained tilt towards the pointer: at most 4° (mouse only; CSS also disables it
  // for touch and reduced motion).
  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.dataset.tilting = '';
    el.style.setProperty('--ty', `${(x * 8).toFixed(2)}deg`);
    el.style.setProperty('--tx', `${(-y * 6).toFixed(2)}deg`);
  }
  function onPointerLeave(e: PointerEvent<HTMLElement>) {
    const el = e.currentTarget;
    delete el.dataset.tilting;
    el.style.setProperty('--ty', '0deg');
    el.style.setProperty('--tx', '0deg');
  }

  return (
    <article
      aria-labelledby={titleId}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="pcard print-plain relative flex w-full flex-col overflow-hidden rounded-card bg-ink-900"
    >
      <ProjectPreview number={number} period={project.period} variant={project.theme} />
      <div className="grid content-start gap-3.5 px-6 pb-7 pt-6 lg:px-7 lg:pb-8 lg:pt-7">
        <h3 id={titleId} className="ptitle text-[1.375rem] font-bold leading-tight tracking-[-0.01em] text-white">
          {project.name}
        </h3>
        <p className="pdesc -mt-1.5 text-[0.9375rem] text-fg-muted">{project.description}</p>
        {project.labels.length > 0 && (
          // Shown above the title, but follows it in reading order.
          <ul aria-label="Technologies" className="tags -order-1 flex flex-wrap gap-2">
            {project.labels.map((label) => (
              <li key={label} className="tag rounded-full px-2.5 py-0.5 font-mono text-xs leading-relaxed text-white">
                {label}
              </li>
            ))}
          </ul>
        )}
        <ul className="pts mt-1 grid gap-2.5 text-fg">
          {project.points.map((point) => (
            <li key={point} className="bullet relative pl-5">
              <PointText text={point} />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
