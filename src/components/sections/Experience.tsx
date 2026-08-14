import { experience } from '../../data/portfolio'
import { AnimatedSection } from '../animations/AnimatedSection'
import { ExperienceCard } from '../ui/ExperienceCard'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Career"
            title="Experience"
            description="A backend-first quality engineering path across telecom, retail, platform, and enterprise delivery."
          />
        </AnimatedSection>

        <ol className="relative mt-12 space-y-8 border-l border-white/10 pl-6 sm:pl-8">
          {experience.map((role) => (
            <li key={role.id} className="relative">
              <span className="absolute top-6 -left-[29px] h-3 w-3 rounded-full border border-sky-300 bg-sky-400 shadow-[0_0_12px_rgb(56_189_248/0.6)] sm:-left-[37px]" />
              <AnimatedSection>
                <ExperienceCard
                  company={role.company}
                  role={role.role}
                  period={role.period}
                  current={role.current}
                  description={role.description}
                  highlights={role.highlights}
                  technologies={role.technologies}
                />
              </AnimatedSection>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
