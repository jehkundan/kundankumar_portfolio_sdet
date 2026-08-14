import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { terminalLines } from '../../data/portfolio'

export function HeroTerminal() {
  const reduceMotion = useReducedMotion()
  const [visibleCount, setVisibleCount] = useState(reduceMotion ? terminalLines.length : 0)
  const [typed, setTyped] = useState(reduceMotion ? terminalLines[terminalLines.length - 1]?.value ?? '' : '')

  useEffect(() => {
    if (reduceMotion) return

    let cancelled = false
    let timeout: number

    const run = async () => {
      for (let i = 0; i < terminalLines.length; i += 1) {
        if (cancelled) return
        setVisibleCount(i + 1)
        const value = terminalLines[i].value
        setTyped('')
        for (let c = 0; c <= value.length; c += 1) {
          if (cancelled) return
          setTyped(value.slice(0, c))
          await new Promise<void>((resolve) => {
            timeout = window.setTimeout(resolve, 18)
          })
        }
        await new Promise<void>((resolve) => {
          timeout = window.setTimeout(resolve, 280)
        })
      }
    }

    void run()
    return () => {
      cancelled = true
      window.clearTimeout(timeout)
    }
  }, [reduceMotion])

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1018]/80 backdrop-blur-sm">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <p className="ml-2 font-mono text-[11px] text-slate-500">quality-engineering — zsh</p>
      </div>
      <div className="space-y-3 px-4 py-4 font-mono text-[12px] leading-relaxed text-slate-300 sm:text-[13px]">
        {terminalLines.slice(0, visibleCount).map((line, index) => {
          const isCurrent = index === visibleCount - 1
          const value = isCurrent ? typed : line.value
          return (
            <div key={line.prompt}>
              <p className="text-sky-300">{line.prompt}</p>
              <p className="text-slate-200">
                {value}
                {isCurrent && !reduceMotion ? (
                  <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-px bg-sky-300 align-middle" />
                ) : null}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
