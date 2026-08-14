import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Download, Mail, MapPin } from 'lucide-react'
import { profile, site } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Button } from '../ui/Button'
import { EcosystemGraph } from '../ui/EcosystemGraph'
import { HeroTerminal } from '../ui/HeroTerminal'
import { SocialLink } from '../ui/SocialLink'
import { StatusPill } from '../ui/StatusPill'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const [specialtyIndex, setSpecialtyIndex] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const id = window.setInterval(() => {
      setSpecialtyIndex((current) => (current + 1) % profile.specialties.length)
    }, 2400)
    return () => window.clearInterval(id)
  }, [reduceMotion])

  return (
    <section id="home" className="relative min-h-[calc(100svh)] overflow-x-hidden pt-24 pb-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute top-40 right-0 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute inset-0 grid-fade" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(520px,0.95fr)] lg:gap-16">
        <div className="min-w-0">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <StatusPill pulse>{profile.availability}</StatusPill>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-lg text-sky-200/90 sm:text-xl">{profile.role}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">
              {profile.tagline}
            </p>
            <p className="mt-5 font-mono text-sm text-slate-300">
              <span className="text-slate-500">focus/</span>
              <motion.span
                key={profile.specialties[specialtyIndex]}
                className="inline-block text-sky-300"
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
              >
                {profile.specialties[specialtyIndex]}
              </motion.span>
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="#experience" className="w-full sm:w-auto">
                Explore My Experience
              </Button>
              <Button href="#projects" variant="secondary" className="w-full sm:w-auto">
                View Projects
              </Button>
              <Button href={site.resumeUrl} variant="secondary" download className="w-full sm:w-auto">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <SocialLink href={profile.social.email} label="Email" icon={Mail} />
              <SocialLink href={profile.social.linkedin} label="LinkedIn" icon={LinkedinIcon} />
              <SocialLink href={profile.social.github} label="GitHub" icon={GithubIcon} />
              <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="flex min-w-0 flex-col gap-6"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <EcosystemGraph />
          <HeroTerminal />
        </motion.div>
      </div>
    </section>
  )
}
