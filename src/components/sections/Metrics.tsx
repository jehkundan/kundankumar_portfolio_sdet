import { metrics } from '../../data/portfolio'
import { AnimatedSection } from '../animations/AnimatedSection'
import { MetricCard } from '../ui/MetricCard'
import { SectionHeading } from '../ui/SectionHeading'

export function Metrics() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading eyebrow="Impact" title="Measured quality outcomes" />
        </AnimatedSection>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {metrics.map((metric) => (
            <MetricCard
              key={metric.label}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
              decimals={metric.decimals}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
