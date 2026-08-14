import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useInViewOnce } from '../../hooks/useInViewOnce'

type MetricCardProps = {
  value: number
  suffix: string
  label: string
  decimals: number
}

export function MetricCard({ value, suffix, label, decimals }: MetricCardProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.4)
  const reduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(reduceMotion ? value : 0)

  useEffect(() => {
    if (!inView) return
    if (reduceMotion) {
      setDisplay(value)
      return
    }

    const duration = 1200
    const start = performance.now()

    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setDisplay(value * eased)
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduceMotion, value])

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
    >
      <p className="bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
        {display.toFixed(decimals)}
        {suffix}
      </p>
      <p className="mt-3 text-sm text-slate-400">{label}</p>
    </div>
  )
}
