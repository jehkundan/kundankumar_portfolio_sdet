import { cn } from '../../lib/cn'

type ArchitectureNodeProps = {
  label: string
  accent?: boolean
  className?: string
}

export function ArchitectureNode({ label, accent = false, className }: ArchitectureNodeProps) {
  return (
    <div
      className={cn(
        'relative min-w-0 rounded-xl border px-3 py-2.5 text-center',
        accent
          ? 'border-sky-400/30 bg-sky-400/10 shadow-[0_0_24px_rgb(56_189_248/0.12)]'
          : 'border-white/10 bg-white/[0.03]',
        className,
      )}
    >
      <p className="font-mono text-[11px] tracking-[0.14em] text-slate-200 uppercase">
        {label}
      </p>
    </div>
  )
}
