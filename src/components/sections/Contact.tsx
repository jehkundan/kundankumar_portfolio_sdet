import { Download, Mail, MapPin } from 'lucide-react'
import { contact, profile, site } from '../../data/portfolio'
import { AnimatedSection } from '../animations/AnimatedSection'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Button } from '../ui/Button'

export function Contact() {
  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatedSection>
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,rgb(56_189_248/0.12),transparent_40%),radial-gradient(circle_at_bottom_right,rgb(129_140_248/0.12),transparent_35%)] px-6 py-12 sm:px-10">
            <p className="font-mono text-[11px] tracking-[0.2em] text-sky-300/80 uppercase">
              Contact
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              {contact.headline}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
              {contact.supporting}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={profile.social.email}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send Email
              </Button>
              <Button href={profile.social.linkedin} variant="secondary">
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </Button>
              <Button href={profile.social.github} variant="secondary">
                <GithubIcon className="h-4 w-4" />
                GitHub
              </Button>
              <Button href={site.resumeUrl} variant="secondary" download>
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-400">
              <a href={profile.social.email} className="hover:text-white">
                {profile.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
