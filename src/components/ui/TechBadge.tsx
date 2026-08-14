import { cn } from '../../lib/cn'

type TechBadgeProps = {
  label: string
  className?: string
}

export function TechBadge({ label, className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] tracking-wide text-slate-300',
        className,
      )}
    >
      {label}
    </span>
  )
}
