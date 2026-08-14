import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navItems, profile } from '../../data/portfolio'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../lib/cn'

const DESKTOP_NAV_QUERY = '(min-width: 1024px)'

export function Navbar() {
  const activeId = useActiveSection()
  const [scrolled, setScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [menuTop, setMenuTop] = useState(72)
  const reduceMotion = useReducedMotion()
  const barRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const updateMenuTop = () => {
      const bar = barRef.current
      if (!bar) return
      setMenuTop(bar.getBoundingClientRect().bottom + 8)
    }

    updateMenuTop()
    const observer = new ResizeObserver(updateMenuTop)
    if (barRef.current) observer.observe(barRef.current)
    window.addEventListener('resize', updateMenuTop)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateMenuTop)
    }
  }, [scrolled, isMenuOpen])

  useEffect(() => {
    if (!isMenuOpen) return

    const closeMenu = () => setIsMenuOpen(false)

    const closeOnTouchMove = (event: TouchEvent) => {
      const target = event.target
      if (target instanceof Node && menuRef.current?.contains(target)) return
      closeMenu()
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
    }

    window.addEventListener('scroll', closeMenu, { passive: true })
    window.addEventListener('touchmove', closeOnTouchMove, { passive: true })
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      window.removeEventListener('scroll', closeMenu)
      window.removeEventListener('touchmove', closeOnTouchMove)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isMenuOpen])

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_NAV_QUERY)
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const handleNavClick = () => {
    setIsMenuOpen(false)
  }

  const menuTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }

  return (
    <>
      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            key="mobile-menu-backdrop"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={menuTransition}
            className="mobile-menu-backdrop pointer-events-none fixed inset-0 z-40 lg:hidden"
          />
        ) : null}
      </AnimatePresence>

      <header className="fixed inset-x-0 top-0 z-[60]">
        <div
          ref={barRef}
          className={cn(
            'mx-auto flex max-w-6xl items-center justify-between px-4 py-3 transition sm:px-6',
            scrolled && 'glass mt-2 rounded-2xl border border-white/10 px-4 shadow-lg shadow-black/20',
          )}
        >
          <a href="#home" className="font-medium tracking-tight text-white">
            {profile.name}
          </a>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  'relative rounded-full px-3 py-1.5 text-sm text-slate-400 transition hover:text-white',
                  activeId === item.id && 'text-white',
                )}
              >
                {activeId === item.id ? (
                  <span className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.06]" />
                ) : null}
                <span className="relative">{item.label}</span>
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((value) => !value)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen ? (
            <motion.nav
              key="mobile-navigation"
              ref={menuRef}
              id="mobile-navigation"
              aria-label="Mobile"
              initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
              transition={menuTransition}
              style={{ top: menuTop }}
              className="mobile-menu-panel pointer-events-auto fixed right-4 left-4 z-50 h-auto touch-pan-y rounded-3xl border border-white/10 px-5 pt-5 pb-6 shadow-2xl lg:hidden"
            >
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={cn(
                      'min-h-11 rounded-xl px-5 py-3 text-sm text-slate-300 transition-colors',
                      activeId === item.id &&
                        'border border-white/10 bg-white/5 text-white',
                    )}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  )
}
