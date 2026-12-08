import { projects, projectsMeta } from '../../content/projects';
import { SectionHeader } from '../layout/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { ProjectCard } from './ProjectCard';

// STORY-004 (rebuilt and verified in STORY-013). All six visible; no tabs or carousel.
export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-16 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
        <SectionHeader index="02" label="Selected projects" title="Selected Projects" titleId="projects-title" meta={projectsMeta} />
        <ol className="projects-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.id} delay={(i % 2) * 60} className="flex">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
