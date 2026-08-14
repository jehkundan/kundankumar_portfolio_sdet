import { projects } from '../../data/portfolio'
import { AnimatedSection } from '../animations/AnimatedSection'
import { ProjectCard } from '../ui/ProjectCard'
import { SectionHeading } from '../ui/SectionHeading'

export function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Selected work"
            title="Projects"
            description="Architecture-minded quality engineering across telecom backends, device platforms, retail, and insurance systems."
          />
        </AnimatedSection>
        <div className="mt-12 space-y-6">
          {projects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 0.04}>
              <ProjectCard
                name={project.name}
                category={project.category}
                description={project.description}
                work={project.work}
                tags={project.tags}
                highlight={project.highlight}
                architecture={project.architecture}
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
