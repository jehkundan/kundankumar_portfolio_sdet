import { motion, useReducedMotion } from 'framer-motion'
import { heroArchitecture } from '../../data/portfolio'
import { cn } from '../../lib/cn'

const NODE_LINES: Record<string, readonly string[]> = {
  'Mobile App': ['MOBILE', 'APP'],
  'Backend API': ['BACKEND', 'API'],
  Microservices: ['MICRO', 'SERVICE'],
  'Router / CPE': ['ROUTER', '/ CPE'],
  'External Services': ['EXTERNAL', 'SERVICES'],
}

const TECH_TAGS = ['REST API', 'JAVA', 'MICROSERVICE', 'CI/CD'] as const

function EcosystemNode({
  label,
  accent,
  delay,
}: {
  label: string
  accent: boolean
  delay: number
}) {
  const reduceMotion = useReducedMotion()
  const lines = NODE_LINES[label] ?? [label]

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'relative z-10 flex h-[68px] min-w-0 flex-1 items-center justify-center rounded-xl border px-2 py-2 text-center lg:px-3',
        accent
          ? 'border-cyan-400/40 bg-cyan-400/5 shadow-[0_0_20px_rgb(34_211_238/0.12)]'
          : 'border-white/10 bg-white/[0.03]',
      )}
    >
      <p className="font-mono text-[10px] leading-4 tracking-[0.12em] text-slate-200 uppercase sm:text-[11px] sm:leading-[1.15]">
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
    </motion.div>
  )
}

function HorizontalConnector({ delay }: { delay: number }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative z-0 h-px w-3 shrink-0 overflow-hidden bg-white/15 lg:w-4" aria-hidden="true">
      {!reduceMotion ? (
        <motion.span
          className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-sky-300"
          animate={{ x: [-8, 20] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear', delay }}
        />
      ) : null}
    </div>
  )
}

function VerticalConnector() {
  return <div className="mx-auto h-6 w-px bg-white/15" aria-hidden="true" />
}

export function EcosystemGraph() {
  return (
    <div className="relative flex min-h-[230px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b1018]/80 p-6 backdrop-blur-sm sm:min-h-[250px] sm:p-8">
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-50" />
      <p className="relative font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
        Engineering ecosystem
      </p>

      <div className="relative mt-8 hidden w-full items-center lg:flex">
        {heroArchitecture.flatMap((node, index) => {
          const items = [
            <EcosystemNode
              key={node}
              label={node}
              accent={index === 2}
              delay={index * 0.08}
            />,
          ]
          if (index < heroArchitecture.length - 1) {
            items.push(<HorizontalConnector key={`${node}-connector`} delay={index * 0.2} />)
          }
          return items
        })}
      </div>

      <div className="relative mt-8 space-y-0 lg:hidden">
        {heroArchitecture.map((node, index) => (
          <div key={node} className="flex flex-col items-stretch">
            <EcosystemNode label={node} accent={index === 2} delay={index * 0.08} />
            {index < heroArchitecture.length - 1 ? <VerticalConnector /> : null}
          </div>
        ))}
      </div>

      <div className="relative mt-8 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {TECH_TAGS.map((label) => (
          <span
            key={label}
            className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-center font-mono text-[10px] tracking-[0.16em] text-slate-400 transition hover:border-sky-400/25 hover:text-slate-200"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
