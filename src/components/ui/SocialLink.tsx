import type { ComponentType, SVGProps } from 'react'
import { cn } from '../../lib/cn'

type SocialLinkProps = {
  href: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  className?: string
}

export function SocialLink({ href, label, icon: Icon, className }: SocialLinkProps) {
  const external = href.startsWith('http')

  return (
    <a
      href={href}
      aria-label={label}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className={cn(
        'inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-white',
        className,
      )}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </a>
  )
}
