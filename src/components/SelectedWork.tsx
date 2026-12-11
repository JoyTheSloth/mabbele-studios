import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { BTN, Label } from './ui'

const PICKS = ['after-class', 'moksa-coffee-house', 'flatzy-kolkata', 'wyrcan-media']

export const SelectedWork: React.FC = () => {
  const projects = PICKS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  )

  return (
    <section
      id="selected-work"
      className="relative border-t border-line/15 bg-canvas"
      aria-labelledby="selected-work-title"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Label index="01">Selected work</Label>
            <h2
              id="selected-work-title"
              className="mt-3 text-[clamp(1.9rem,4.4vw,3.2rem)] font-black uppercase leading-[0.98] tracking-[-0.04em] text-ink"
            >
              Built, shipped, still running.
            </h2>
          </div>
          <Link to="/services" className={BTN.text}>
            All projects
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col border border-line/15 bg-canvas transition-colors duration-300 hover:border-brand/50"
            >
              <div className="overflow-hidden border-b border-line/15 bg-surface">
                {project.cover ? (
                  <img
                    src={project.cover}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center">
                    <span className="font-mono text-5xl font-bold tracking-tighter text-ink/10">
                      {project.title.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span>
                    {project.index} // {project.category}
                  </span>
                  <span className="flex items-center gap-1.5 text-ink/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-[-0.02em] text-ink">{project.title}</h3>
                <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted">{project.summary}</p>

                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit items-center gap-2 border border-line/25 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-canvas"
                  >
                    Visit website
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    Sample build
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SelectedWork
