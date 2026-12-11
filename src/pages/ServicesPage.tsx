import React from 'react'
import { Services } from '../components/Services'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const STACK: { title: string; line: string; tags: string[] }[] = [
  { title: 'Modern frameworks', line: 'Fast to build, fast to load.', tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'] },
  { title: 'Motion & 3D', line: 'Smooth, never laggy.', tags: ['Framer Motion', 'WebGL', 'Canvas'] },
  { title: 'Performance', line: 'Measured, not assumed.', tags: ['Web Vitals', 'Schema', 'Headless CMS'] },
]

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-canvas">
      <Services onSelectService={() => navigate('/contact')} />

      {/* ─── How the work is made ─── */}
      <section className="border-t border-ink/10 bg-canvas text-ink">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 border-b border-line/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">
                02 // Under the hood
              </span>
              <h2 className="mt-3 font-mono text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-tight tracking-[-0.03em]">
                How it is built
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              The same stack on every project, kept small on purpose.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px bg-line/15 sm:grid-cols-3">
            {STACK.map((item, i) => (
              <div key={item.title} className="bg-surface p-6 sm:p-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.line}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-line/15 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <p className="text-sm text-muted">Something else in mind? We build bespoke software too.</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-6 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-canvas transition-colors duration-300 hover:bg-transparent hover:text-ink"
            >
              Start a conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
