import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS } from '../data/projects';

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="FEATURED PROJECTS"
          title="Things I've Built & Explored."
          subtitle="Selected products, hackathon systems, client platforms, and active cybersecurity practice."
        />

        {/* Spacious Two-Column Grid on Desktop & Tablet, Single-Column on Mobile */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              featuredWide={project.id === 'owasp'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
