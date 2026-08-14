import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  download?: boolean
  className?: string
}

export function Button({
  href,
  children,
  variant = 'primary',
  download,
  className,
}: ButtonProps) {
  const external = href.startsWith('http')

  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition',
        variant === 'primary' &&
          'bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 shadow-[0_0_24px_rgb(56_189_248/0.18)] hover:brightness-110',
        variant === 'secondary' &&
          'border border-white/12 bg-white/[0.04] text-white hover:border-white/25 hover:bg-white/[0.07]',
        variant === 'ghost' && 'text-slate-300 hover:text-white',
        className,
      )}
    >
      {children}
    </a>
  )
}
