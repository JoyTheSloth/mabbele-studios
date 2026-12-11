import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { BTN, Label } from './ui'

/** The closing note on the home page: one question, two ways forward. */
export const ClosingCTA: React.FC = () => (
  <section className="border-t border-line/15 bg-surface" aria-labelledby="closing-cta-title">
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Label index="04">Next</Label>
          <h2
            id="closing-cta-title"
            className="mt-4 text-[clamp(2rem,5vw,3.6rem)] font-black uppercase leading-[0.96] tracking-[-0.045em] text-ink"
          >
            Have something in mind?
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Send a few lines, or book a 20-minute call and pick the time yourself.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
          <Link to="/contact" className={BTN.primary}>
            Start a conversation
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link to="/process" className={BTN.ghost}>
            See the process
          </Link>
        </div>
      </div>
    </div>
  </section>
)

export default ClosingCTA
