import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function MouseGlow() {
  const reduceMotion = useReducedMotion()
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    if (!media.matches || reduceMotion) return

    setEnabled(true)
    const onMove = (event: MouseEvent) => {
      setPos({ x: event.clientX, y: event.clientY })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduceMotion])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      style={{
        background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgb(56 189 248 / 0.07), transparent 55%)`,
      }}
    />
  )
}
