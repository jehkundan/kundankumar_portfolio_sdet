import portrait from '../../assets/kundan-kumar.jpg'
import { profile } from '../../data/portfolio'
import { cn } from '../../lib/cn'

type ProfilePortraitProps = {
  size?: 'sm' | 'md' | 'lg'
  shape?: 'rounded' | 'circle'
  className?: string
}

const sizes = {
  sm: 'h-20 w-20',
  md: 'h-40 w-40 sm:h-48 sm:w-48',
  lg: 'h-56 w-56 sm:h-64 sm:w-64 lg:h-72 lg:w-72',
}

export function ProfilePortrait({
  size = 'lg',
  shape = 'rounded',
  className,
}: ProfilePortraitProps) {
  const radius = shape === 'circle' ? 'rounded-full' : 'rounded-[1.6rem]'
  const innerRadius = shape === 'circle' ? 'rounded-full' : 'rounded-[1.52rem]'

  return (
    <div
      className={cn(
        'relative shrink-0 p-px',
        radius,
        'bg-gradient-to-br from-sky-300/70 via-white/10 to-indigo-400/60',
        'shadow-[0_0_40px_rgb(56_189_248/0.12)]',
        sizes[size],
        className,
      )}
    >
      <div className={cn('h-full w-full overflow-hidden bg-[#0b1018]', innerRadius)}>
        <img
          src={portrait}
          alt={`${profile.name}, ${profile.role}`}
          width={1024}
          height={1024}
          className="h-full w-full object-cover object-[center_12%]"
        />
      </div>
    </div>
  )
}
