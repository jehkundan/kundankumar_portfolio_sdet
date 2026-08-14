import type { LucideIcon } from 'lucide-react'

type AchievementCardProps = {
  title: string
  description: string
  icon: LucideIcon
}

export function AchievementCard({ title, description, icon: Icon }: AchievementCardProps) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-sky-400/25 hover:bg-white/[0.05]">
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-sky-400/10 text-sky-300">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-medium text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
    </article>
  )
}
