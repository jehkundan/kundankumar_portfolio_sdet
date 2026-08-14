import { about } from '../../data/portfolio'
import { AnimatedSection } from '../animations/AnimatedSection'
import { ProfilePortrait } from '../ui/ProfilePortrait'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatedSection>
          <div className="grid items-start gap-8 lg:grid-cols-[18rem_1fr]">
            <div className="flex justify-center lg:justify-start">
              <ProfilePortrait size="md" />
            </div>
            <div>
              <SectionHeading
                eyebrow="Engineering profile"
                title={about.title}
                description={about.summary[0]}
              />
              <div className="mt-5 max-w-3xl space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                {about.summary.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {about.focus.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.06}>
              <article className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-sky-400/25">
                <p className="font-mono text-[11px] tracking-[0.18em] text-sky-300/80">
                  {item.label}
                </p>
                <h3 className="mt-3 text-lg font-medium text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
