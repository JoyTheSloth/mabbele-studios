import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PROJECTS, type Project } from '../data/projects'
import { ProjectHero } from './ProjectHero'

interface ServicesProps {
  onSelectService: (serviceName: string) => void
}

const STAGGER = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } }
const FADE_UP = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
}

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <motion.article variants={FADE_UP} className="group flex flex-col">
    <div className="flex h-full flex-col border border-line/15 bg-surface transition-colors duration-300 hover:border-brand/60">
      <div className="flex flex-1 flex-col">

      {project.cover ? (
        <div className="overflow-hidden border-b border-line/15">
          <img
            src={project.cover}
            alt=""
            loading="lazy"
            className="aspect-[16/9] w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/10] items-center justify-center border-b border-line/15 bg-deep">
          <span className="font-mono text-[clamp(3rem,7vw,5rem)] font-bold tracking-[-0.06em] text-ink/10">
            {project.title.slice(0, 2).toUpperCase()}
          </span>
        </div>
      )}

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <h3 className="text-lg font-bold tracking-[-0.02em] text-ink sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">{project.summary}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/15 p-4 sm:p-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {project.status === 'Deployed' ? 'Live project' : 'Sample build'}
        </span>

        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-line/25 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-canvas"
          >
            Visit website
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <Link
            to={`/services/${project.slug}`}
            className="inline-flex items-center gap-2 border border-line/25 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-canvas"
          >
            Visit website
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        )}
      </div>
    </div>
  </motion.article>
)

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const featured = PROJECTS.find((p) => p.slug === 'after-class') ?? PROJECTS[0]
  const rest = PROJECTS.filter((p) => p.slug !== featured.slug)

  return (
    <>
    <ProjectHero project={featured} />

    <section
      id="services"
      className="relative overflow-hidden bg-canvas text-ink"
      aria-label="Projects"
    >
      {/* faint crimson glow, top right */}
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-brand/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
        {/* ─── Real / Deployed Websites ─── */}
        {(() => {
          const SAMPLE_ORDER = [
            'kanglei-weaves',
            'moksa-coffee-house',
            'loktak-estates',
            'hamlet-tea-room',
            'lazeez-a-gulmarg',
            'studio-dashboard',
            'redemy',
          ]
          const deployed = PROJECTS.filter((p) => p.status === 'Deployed')
          const samples = rest
            .filter((p) => p.status === 'Sample')
            .sort((a, b) => {
              const ia = SAMPLE_ORDER.indexOf(a.slug)
              const ib = SAMPLE_ORDER.indexOf(b.slug)
              return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib)
            })
          return (
            <>
              {deployed.length > 0 && (
                <div className="mb-16">
                  <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-line/15 pb-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-brand">
                      02 // Deployed websites
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                      {deployed.length} live builds
                    </span>
                  </div>

                  <motion.div
                    variants={STAGGER}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {deployed.map((project) => (
                      <ProjectCard key={project.slug} project={project} />
                    ))}
                  </motion.div>
                </div>
              )}

              {samples.length > 0 && (
                <div>
                  <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-line/15 pb-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-muted">
                      03 // Sample concepts
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                      {samples.length} studio concepts
                    </span>
                  </div>

                  <motion.div
                    variants={STAGGER}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {samples.map((project) => (
                      <ProjectCard key={project.slug} project={project} />
                    ))}
                  </motion.div>
                </div>
              )}
            </>
          )
        })()}

        {/* ─── Footer strip ─── */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 border border-line/15 p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h4 className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-ink">
              Built and shipped in-house
            </h4>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-muted">
              Client work stays private under NDA; everything above is published with permission.
            </p>
          </div>
          <button
            onClick={() => onSelectService('Something else')}
            className="inline-flex cursor-pointer items-center gap-2 border border-line/25 px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink transition-colors hover:border-brand hover:text-brand"
          >
            Ask a question
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
    </>
  )
}

export default Services
