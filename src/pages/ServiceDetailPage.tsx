import React, { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ExternalLink } from 'lucide-react'
import { PROJECTS, getProject } from '../data/projects'
import { NortheastMapBackdrop } from '../components/NortheastMapBackdrop'

const HAIRLINE = 'border-line/15'

const FADE_UP = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const } },
}

const SectionLabel: React.FC<{ children: React.ReactNode; aside?: string }> = ({ children, aside }) => (
  <div className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-3 ${HAIRLINE}`}>
    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-brand">
      {children}
    </span>
    {aside && <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{aside}</span>}
  </div>
)

const ItemList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3 text-[13px] leading-snug text-ink/85">
        <span className="mt-2 h-1 w-1 shrink-0 bg-brand" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
)

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const project = getProject(slug)
  const [activePoster, setActivePoster] = useState(0)

  // The campaign strip lights one poster at a time, like the art director's desk.
  useEffect(() => {
    const posters = project?.gallery?.length ?? 0
    if (posters < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setActivePoster((n) => (n + 1) % posters), 1600)
    return () => window.clearInterval(id)
  }, [project])

  if (!project) return <Navigate to="/services" replace />

  const { detail } = project
  const others = PROJECTS.filter((item) => item.slug !== project.slug)

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <section
        className="relative mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 sm:pt-28 lg:px-8"
        aria-label={`${project.title} project details`}
      >
        <NortheastMapBackdrop />
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 border border-line/20 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:border-ink hover:text-ink"
        >
          <ChevronLeft className="h-3 w-3" />
          All projects
        </Link>

        {/* ─── Header ─── */}
        <motion.div
          variants={FADE_UP}
          initial="hidden"
          animate="visible"
          className={`mt-6 border-b pb-8 ${HAIRLINE}`}
        >
          <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            {project.index} // {project.category}
          </span>
          <h1 className="mt-4 font-mono text-[clamp(2.2rem,6vw,4.6rem)] font-bold leading-[0.92] tracking-[-0.05em] text-ink">
            {project.title.toLowerCase()}<span className="text-brand">.</span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/80">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {project.status}
            </span>
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-canvas transition-colors duration-300 hover:bg-brand hover:text-ink"
              >
                Visit website
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{detail.intro}</p>
        </motion.div>

        {/* ─── Live preview, framed like a browser ─── */}
        {project.href && project.cover && (
          <div className="mt-8 max-w-4xl">
            <div className="block overflow-hidden border border-line/20 bg-deep">
              <div className="flex items-center justify-between gap-3 border-b border-line/20 px-4 py-2.5">
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full border border-line/40" />
                  <span className="h-2 w-2 rounded-full border border-line/40" />
                  <span className="h-2 w-2 rounded-full border border-line/40" />
                </span>
                <span className="truncate font-mono text-[10px] tracking-[0.16em] text-muted">
                  {project.href
                    .replace(/^https?:\/\//, '')
                    .replace(/\/index\.html$/, '')
                    .replace(/\/$/, '')}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-ink/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Live
                </span>
              </div>
              <img
                src={project.cover}
                alt={`${project.title} screenshot`}
                loading="lazy"
                className="aspect-video w-full object-cover object-top"
              />
            </div>

          </div>
        )}

        {/* ─── Sample cover ─── */}
        {!project.gallery && !project.href && project.cover && (
          <div className={`mt-8 overflow-hidden border ${HAIRLINE}`}>
            <img
              src={project.cover}
              alt={`${project.title} concept artwork`}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        {/* ─── Campaign strip ─── */}
        {project.gallery ? (
          <div className="mt-12">
            <SectionLabel aside={`${project.gallery.length} posters · cycling`}>Campaign</SectionLabel>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
              {project.gallery.map((shot, i) => (
                <figure
                  key={shot.src}
                  className={`overflow-hidden border bg-surface transition-colors duration-700 ${
                    i === activePoster ? 'border-ink/50' : 'border-line/15'
                  }`}
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className={`aspect-[4/5] w-full object-cover transition-all duration-700 ${
                      i === activePoster ? 'scale-[1.03] grayscale-0' : 'grayscale contrast-125'
                    }`}
                  />
                </figure>
              ))}
            </div>
          </div>
        ) : null}

        {/* ─── Headline points ─── */}
        {detail.points && (
          <div className="mt-10 grid grid-cols-1 gap-px bg-line/15 sm:grid-cols-3">
            {detail.points.map((point) => (
              <div key={point} className="bg-surface px-6 py-6">
                <p className="text-[13px] font-semibold leading-snug text-ink/90">{point}</p>
              </div>
            ))}
          </div>
        )}

        {/* ─── Included ─── */}
        <div className="mt-12">
          <SectionLabel aside={`${detail.includes.length} items`}>{detail.includesTitle}</SectionLabel>
          <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
            <ItemList items={detail.includes.slice(0, Math.ceil(detail.includes.length / 2))} />
            <ItemList items={detail.includes.slice(Math.ceil(detail.includes.length / 2))} />
          </div>
        </div>

        {/* ─── Stack ─── */}
        {detail.stack && (
          <div className="mt-12">
            <SectionLabel aside="Built with">Stack</SectionLabel>
            <div className="mt-5 flex flex-wrap gap-2">
              {detail.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-line/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ─── Why ─── */}
        {detail.why && (
          <div className={`mt-12 border p-7 ${HAIRLINE}`}>
            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-brand">
              {detail.heading}
            </span>
            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              {detail.why.map(([title, body]) => (
                <div key={title}>
                  <h3 className="text-[13px] font-bold text-ink">{title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className={`mt-8 border-t pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted ${HAIRLINE}`}>
          {detail.footnote}
        </p>

        <div className={`mt-8 flex flex-col items-start justify-between gap-5 border p-6 sm:flex-row sm:items-center sm:p-7 ${HAIRLINE}`}>
          <div>
            <h2 className="text-sm font-bold text-ink">Want something like {project.title}?</h2>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-muted">
              Send the brief and we come back within one working day.
            </p>
          </div>
          <button
            onClick={() => navigate('/contact', { state: { service: project.title } })}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-ink px-6 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-canvas transition-colors hover:bg-brand hover:text-ink"
          >
            Start an enquiry
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* ─── Other projects ─── */}
        <div className="mt-12">
          <SectionLabel>Also from the studio</SectionLabel>
          <div className={`mt-5 grid grid-cols-1 gap-px border bg-line/15 sm:grid-cols-2 ${HAIRLINE}`}>
            {others.map((other) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                className="group flex items-center justify-between gap-4 bg-surface px-6 py-6 transition-colors hover:bg-surface"
              >
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {other.index} // {other.category}
                  </span>
                  <span className="mt-1 block text-sm font-bold text-ink transition-colors group-hover:text-brand">
                    {other.title}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-brand" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServiceDetailPage
