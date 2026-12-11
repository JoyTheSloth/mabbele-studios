import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { Project } from '../data/projects'
import { NortheastMapBackdrop } from './NortheastMapBackdrop'

interface ProjectHeroProps {
  project: Project
}

const FLATZY_SCREENS = [
  { src: '/projects/flatzy/01.jpg', alt: 'Flatzy Kolkata — local rental discovery home' },
  { src: '/projects/flatzy/02.jpg', alt: 'Flatzy Kolkata — quick enquiry for renting or buying' },
  { src: '/projects/flatzy/03.jpg', alt: 'Flatzy Kolkata — serviced stays in New Town' },
  { src: '/projects/flatzy/04.jpg', alt: 'Flatzy Kolkata — flatmate & roommate finder' },
  { src: '/projects/flatzy/05.jpg', alt: 'Flatzy Kolkata — rental & resale listings' },
]

const FLATZY_DESKTOP_SCREENS = [
  { src: '/projects/flatzy/desktop-01.png', alt: 'Flatzy Kolkata — desktop home hero' },
  { src: '/projects/flatzy/desktop-02.png', alt: 'Flatzy Kolkata — desktop Airbnb & serviced stays' },
  { src: '/projects/flatzy/desktop-03.png', alt: 'Flatzy Kolkata — desktop quick enquiry modal' },
]

const FlatzyDeviceShowcase: React.FC = () => {
  const [mobileIdx, setMobileIdx] = React.useState(0)
  const [desktopIdx, setDesktopIdx] = React.useState(0)

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setMobileIdx((prev) => (prev + 1) % FLATZY_SCREENS.length)
    }, 3200)
    return () => window.clearInterval(id)
  }, [])

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setDesktopIdx((prev) => (prev + 1) % FLATZY_DESKTOP_SCREENS.length)
    }, 4200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="relative pb-6 pr-4 sm:pr-8">
      {/* Larger MacBook mockup */}
      <div className="w-full max-w-[540px]">
        {/* Lid / screen bezel */}
        <div className="rounded-t-2xl border-[6px] border-ink bg-ink p-1.5 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.28)]">
          <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-white/25" aria-hidden="true" />
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface">
            <AnimatePresence mode="wait">
              <motion.img
                key={FLATZY_DESKTOP_SCREENS[desktopIdx].src}
                src={FLATZY_DESKTOP_SCREENS[desktopIdx].src}
                alt={FLATZY_DESKTOP_SCREENS[desktopIdx].alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="h-full w-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </div>
        {/* MacBook base */}
        <div className="mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-xl bg-ink/85 shadow-md" />
      </div>

      {/* Smaller iPhone mockup tucked in front on the right */}
      <div className="absolute right-0 bottom-0 z-10 w-[140px] rounded-[1.8rem] border-[4px] border-ink bg-ink p-1 shadow-[0_22px_45px_-12px_rgba(0,0,0,0.4)] sm:w-[165px]">
        <div
          className="absolute top-2 left-1/2 z-20 h-2.5 w-12 -translate-x-1/2 rounded-full bg-ink"
          aria-hidden="true"
        />
        <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[1.45rem] bg-surface">
          <AnimatePresence mode="wait">
            <motion.img
              key={FLATZY_SCREENS[mobileIdx].src}
              src={FLATZY_SCREENS[mobileIdx].src}
              alt={FLATZY_SCREENS[mobileIdx].alt}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover object-top"
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

/**
 * Featured project hero at the top of /services:
 * Left: title, summary, and "Visit live site" CTA.
 * Right: live site preview.
 * Bottom: 6-column campaign poster strip.
 */
export const ProjectHero: React.FC<ProjectHeroProps> = ({ project }) => {
  const posters = (project.gallery ?? []).slice(0, 6)

  return (
    <section
      className="relative overflow-hidden border-t border-ink/10 bg-canvas text-ink"
      aria-label="Featured work"
    >
      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-14 sm:px-6 sm:pt-24 lg:px-8">
        {/* ─── Page title ─── */}
        <div className="mb-10 border-b border-line/15 pb-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">
            01 // Projects
          </span>
          <h1 className="mt-2 font-mono text-[clamp(1.6rem,3.4vw,2.5rem)] font-bold leading-tight tracking-[-0.03em] text-ink">
            Projects That We Have Shipped
          </h1>
        </div>

        {/* ─── Top 2-column hero ─── */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Title, description, CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="text-[clamp(2.5rem,5vw,3.75rem)] font-black leading-[0.95] tracking-[-0.035em] text-ink">
              {project.title}
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
              {project.summary}
            </p>

            {project.href && (
              <div className="mt-8">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 border border-ink bg-ink px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-canvas transition-colors duration-300 hover:bg-transparent hover:text-ink"
                >
                  Visit live site
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2.2]" />
                </a>
              </div>
            )}
          </motion.div>

          {/* Right: Live site preview */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {project.cover && (
              <div className="overflow-hidden border border-line/15 bg-surface shadow-[0_20px_50px_-24px_rgba(0,0,0,0.18)]">
                <img
                  src={project.cover}
                  alt={`${project.title} live website preview`}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            )}
          </motion.div>
        </div>

        {/* ─── Bottom 6-poster strip ─── */}
        {posters.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6"
          >
            {posters.map((poster) => (
              <figure
                key={poster.src}
                className="group overflow-hidden border border-line/15 bg-surface"
              >
                <img
                  src={poster.src}
                  alt={poster.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </figure>
            ))}
          </motion.div>
        )}

        {/* ─── Flatzy, Kolkata (mirrored: iPhone left, text right-aligned) ─── */}
        <div className="relative mt-20 overflow-hidden border-t border-line/15 pt-16">
          {/* Subtle architectural grid pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            aria-hidden="true"
            style={{
              backgroundImage:
                'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          <NortheastMapBackdrop className="top-1/2 right-[-6%] w-[62%] max-w-[600px] -translate-y-1/2" />
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Larger MacBook + smaller iPhone carousel */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <FlatzyDeviceShowcase />
            </motion.div>

            {/* Right: Right-aligned title, description, CTA */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 lg:text-right"
            >
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
              Kolkata
            </span>
            <h2 className="mt-2 text-[clamp(1.9rem,3.6vw,2.75rem)] font-black leading-[0.98] tracking-[-0.03em] text-ink">
              flatzy
            </h2>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted sm:text-base lg:ml-auto">
              Kolkata&apos;s unified platform for verified flats, compatible roommates, serviced
              stays, and trusted local brokers — built to replace chaotic listings across New Town,
              Rajarhat, Salt Lake, and Sector V with instant WhatsApp discovery and zero phone
              spam.
            </p>

            <div className="mt-8 flex lg:justify-end">
              <a
                href="https://flatzy.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border border-ink bg-ink px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-canvas transition-colors duration-300 hover:bg-transparent hover:text-ink"
              >
                Visit live site
                <ArrowRight className="h-3.5 w-3.5 stroke-[2.2]" />
              </a>
            </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
