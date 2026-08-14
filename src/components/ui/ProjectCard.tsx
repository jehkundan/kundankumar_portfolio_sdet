import { ArchitectureFlow } from './ArchitectureFlow'
import { TechBadge } from './TechBadge'
import { StatusPill } from './StatusPill'

type ProjectCardProps = {
  name: string
  category: string
  description: string
  work: readonly string[]
  tags: readonly string[]
  highlight: string | null
  architecture: readonly string[]
}

export function ProjectCard({
  name,
  category,
  description,
  work,
  tags,
  highlight,
  architecture,
}: ProjectCardProps) {
  return (
    <article className="grid overflow-hidden rounded-3xl border border-white/10 bg-[#0c1018]/70 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="p-6 sm:p-8">
        <StatusPill>{category}</StatusPill>
        <h3 className="mt-4 text-2xl font-semibold text-white">{name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{description}</p>
        {highlight ? (
          <p className="mt-4 rounded-xl border border-sky-400/20 bg-sky-400/8 px-4 py-3 text-sm text-sky-100">
            {highlight}
          </p>
        ) : null}
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {work.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-slate-300">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <TechBadge key={tag} label={tag} />
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 bg-[radial-gradient(circle_at_top,rgb(56_189_248/0.08),transparent_55%)] p-6 sm:p-8 lg:border-t-0 lg:border-l">
        <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
          Architecture
        </p>
        <ArchitectureFlow nodes={architecture} />
      </div>
    </article>
  )
}
