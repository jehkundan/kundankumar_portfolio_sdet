import { lazy, Suspense } from 'react'
import { MouseGlow } from './components/animations/MouseGlow'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'

const About = lazy(() => import('./components/sections/About').then((m) => ({ default: m.About })))
const Experience = lazy(() =>
  import('./components/sections/Experience').then((m) => ({ default: m.Experience })),
)
const Metrics = lazy(() =>
  import('./components/sections/Metrics').then((m) => ({ default: m.Metrics })),
)
const Projects = lazy(() =>
  import('./components/sections/Projects').then((m) => ({ default: m.Projects })),
)
const TechStack = lazy(() =>
  import('./components/sections/TechStack').then((m) => ({ default: m.TechStack })),
)
const AutomationFramework = lazy(() =>
  import('./components/sections/AutomationFramework').then((m) => ({
    default: m.AutomationFramework,
  })),
)
const Achievements = lazy(() =>
  import('./components/sections/Achievements').then((m) => ({ default: m.Achievements })),
)
const Certifications = lazy(() =>
  import('./components/sections/Certifications').then((m) => ({ default: m.Certifications })),
)
const Education = lazy(() =>
  import('./components/sections/Education').then((m) => ({ default: m.Education })),
)
const Contact = lazy(() =>
  import('./components/sections/Contact').then((m) => ({ default: m.Contact })),
)

function SectionFallback() {
  return <div className="mx-auto h-40 max-w-6xl animate-pulse rounded-3xl bg-white/[0.03]" />
}

export default function App() {
  return (
    <div className="relative">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-slate-950"
      >
        Skip to content
      </a>
      <div className="noise-overlay" />
      <MouseGlow />
      <Navbar />
      <main className="relative z-0">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Experience />
          <Metrics />
          <Projects />
          <TechStack />
          <AutomationFramework />
          <Achievements />
          <Certifications />
          <Education />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
