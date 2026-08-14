import { BadgeCheck } from 'lucide-react'
import { certifications } from '../../data/portfolio'
import { AnimatedSection } from '../animations/AnimatedSection'
import { SectionHeading } from '../ui/SectionHeading'

export function Certifications() {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading eyebrow="Credentials" title="Certifications" />
        </AnimatedSection>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {certifications.map((cert) => (
            <article
              key={cert}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <BadgeCheck className="mb-3 h-5 w-5 text-sky-300" aria-hidden="true" />
              <p className="text-sm font-medium text-white">{cert}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
