import { Award, ShieldCheck, Users } from 'lucide-react'
import { achievements } from '../../data/portfolio'
import { AnimatedSection } from '../animations/AnimatedSection'
import { AchievementCard } from '../ui/AchievementCard'
import { SectionHeading } from '../ui/SectionHeading'

const icons = [Award, ShieldCheck, Users]

export function Achievements() {
  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading eyebrow="Recognition" title="Achievements" />
        </AnimatedSection>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {achievements.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.06}>
              <AchievementCard
                title={item.title}
                description={item.description}
                icon={icons[index] ?? Award}
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
