import { useMemo, useState } from 'react'
import { techCategories } from '../../data/portfolio'
import { AnimatedSection } from '../animations/AnimatedSection'
import { SectionHeading } from '../ui/SectionHeading'
import { cn } from '../../lib/cn'

const ALL = 'all'

export function TechStack() {
  const [active, setActive] = useState<string>(ALL)

  const items = useMemo(() => {
    const source =
      active === ALL ? techCategories : techCategories.filter((category) => category.id === active)

    return source.flatMap((category) =>
      category.items.map((item) => ({ item, category: category.label })),
    )
  }, [active])

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Technology ecosystem"
            title="Skills"
            description="A working stack for API automation, microservices validation, and delivery-aware quality engineering. No invented proficiency scores."
          />
        </AnimatedSection>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            type="button"
            onClick={() => setActive(ALL)}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-sm',
              active === ALL
                ? 'border-sky-400/40 bg-sky-400/10 text-white'
                : 'border-white/10 text-slate-400 hover:text-white',
            )}
          >
            All
          </button>
          {techCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActive(category.id)}
              className={cn(
                'shrink-0 rounded-full border px-3 py-1.5 text-sm',
                active === category.id
                  ? 'border-sky-400/40 bg-sky-400/10 text-white'
                  : 'border-white/10 text-slate-400 hover:text-white',
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {items.map(({ item, category }) => (
            <div
              key={`${category}-${item}`}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 transition hover:-translate-y-0.5 hover:border-sky-400/25 hover:bg-white/[0.05]"
            >
              <p className="text-sm font-medium text-white">{item}</p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase">
                {category}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
