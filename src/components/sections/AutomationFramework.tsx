import { motion, useReducedMotion } from 'framer-motion'
import { automationFramework } from '../../data/portfolio'
import { AnimatedSection } from '../animations/AnimatedSection'
import { ArchitectureNode } from '../ui/ArchitectureNode'
import { SectionHeading } from '../ui/SectionHeading'

function Connector() {
  const reduceMotion = useReducedMotion()
  return (
    <div className="relative mx-auto h-8 w-px overflow-hidden bg-white/10">
      {!reduceMotion ? (
        <motion.span
          className="absolute left-1/2 h-3 w-1.5 -translate-x-1/2 rounded-full bg-indigo-300"
          animate={{ y: [-10, 28] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
      ) : null}
    </div>
  )
}

export function AutomationFramework() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Automation thinking"
            title={automationFramework.title}
            description={automationFramework.description}
          />
        </AnimatedSection>

        <AnimatedSection className="mt-10">
          <div className="rounded-3xl border border-white/10 bg-[#0c1018]/80 p-5 sm:p-8">
            <div className="mx-auto flex max-w-3xl flex-col items-stretch">
              <ArchitectureNode label="Test Cases" accent />
              <Connector />
              <ArchitectureNode label="TestNG / Cucumber" />
              <Connector />
              <ArchitectureNode label="Automation Framework" accent />
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col">
                  <div className="mx-auto h-8 w-px bg-white/10" />
                  <ArchitectureNode label="Selenium" />
                  <div className="mx-auto h-8 w-px bg-white/10" />
                  <ArchitectureNode label="Web UI" />
                </div>
                <div className="flex flex-col">
                  <div className="mx-auto h-8 w-px bg-white/10" />
                  <ArchitectureNode label="Rest Assured" />
                  <div className="mx-auto h-8 w-px bg-white/10" />
                  <ArchitectureNode label="REST APIs" />
                </div>
              </div>
              <div className="mx-auto h-8 w-px bg-white/10" />
              <ArchitectureNode label="Validation / Reporting" />
              <Connector />
              <ArchitectureNode label="Jenkins CI/CD" accent />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
