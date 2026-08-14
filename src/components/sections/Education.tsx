import { education, languages } from '../../data/portfolio'
import { AnimatedSection } from '../animations/AnimatedSection'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <section className="relative py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2">
        <AnimatedSection>
          <SectionHeading eyebrow="Education" title={education.degree} />
          <p className="mt-3 font-mono text-sm text-slate-400">{education.period}</p>
        </AnimatedSection>
        <AnimatedSection>
          <SectionHeading eyebrow="Languages" title="Working languages" as="h3" />
          <div className="mt-5 flex gap-2">
            {languages.map((language) => (
              <span
                key={language}
                className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-300"
              >
                {language}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
