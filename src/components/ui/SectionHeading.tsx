import { cn } from '../../lib/cn'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  as?: 'h2' | 'h3'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
}: SectionHeadingProps) {
  const Heading = as

  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow ? (
        <p className="mb-3 font-mono text-[11px] tracking-[0.22em] text-sky-300/80 uppercase">
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className={cn(
          'font-semibold tracking-tight text-white',
          as === 'h3'
            ? 'text-2xl sm:text-3xl'
            : 'text-3xl sm:text-4xl lg:text-[2.75rem]',
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  )
}
