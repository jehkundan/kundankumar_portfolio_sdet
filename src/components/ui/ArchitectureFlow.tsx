import { motion, useReducedMotion } from 'framer-motion'
import { ArchitectureNode } from './ArchitectureNode'
import { cn } from '../../lib/cn'

type ArchitectureFlowProps = {
  nodes: readonly string[]
  className?: string
}

export function ArchitectureFlow({ nodes, className }: ArchitectureFlowProps) {
  const reduceMotion = useReducedMotion()

  return (
    <div className={cn('flex flex-col gap-2', className)} aria-hidden="true">
      {nodes.map((node, index) => (
        <div key={node} className="flex flex-col items-stretch">
          <ArchitectureNode label={node} accent={index === 0 || index === nodes.length - 1} />
          {index < nodes.length - 1 ? (
            <div className="relative mx-auto h-7 w-px overflow-hidden bg-white/10">
              {!reduceMotion ? (
                <motion.span
                  className="absolute left-1/2 h-3 w-1.5 -translate-x-1/2 rounded-full bg-sky-300"
                  animate={{ y: [-8, 24] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'linear', delay: index * 0.15 }}
                />
              ) : null}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  )
}
