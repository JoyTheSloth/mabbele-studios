import React from 'react'
import { Work } from '../components/Work'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export const WorkPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-canvas">
      <Work />

      {/* Next page teaser */}
      <section className="border-t border-ink/10 bg-canvas text-ink">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-16 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
              02 // Process
            </span>
            <h3 className="mt-2 font-mono text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-tight tracking-[-0.03em]">
              How the work gets made
            </h3>
          </div>
          <Link
            to="/process"
            className="inline-flex items-center gap-2 border border-ink bg-ink px-6 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-canvas transition-colors duration-300 hover:bg-transparent hover:text-ink"
          >
            Explore process
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default WorkPage
