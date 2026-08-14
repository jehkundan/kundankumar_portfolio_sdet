import { TechBadge } from './TechBadge'
import { StatusPill } from './StatusPill'

type ExperienceCardProps = {
  company: string
  role: string
  period: string
  current?: boolean
  description: string
  highlights: readonly string[]
  technologies: readonly string[]
}

export function ExperienceCard({
  company,
  role,
  period,
  current = false,
  description,
  highlights,
  technologies,
}: ExperienceCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[#0c1018]/80 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-medium text-white">{company}</h3>
          <p className="mt-1 text-sm text-sky-200/90">{role}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {current ? <StatusPill pulse>Current</StatusPill> : null}
          <p className="font-mono text-xs text-slate-400">{period}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-400">{description}</p>
      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
        {highlights.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-300" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <TechBadge key={tech} label={tech} />
        ))}
      </div>
    </article>
  )
}
