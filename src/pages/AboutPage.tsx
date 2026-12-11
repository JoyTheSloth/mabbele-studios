import React from 'react'
import { About } from '../components/About'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { NortheastMapBackdrop } from '../components/NortheastMapBackdrop'

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* ─── Pallet Ross style About Hero ─── */}
      <section className="relative overflow-hidden pt-20 pb-10 sm:pt-24 sm:pb-12 text-center">
        {/* Big architectural grid lines only in the About hero */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.08]"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <h1 className="mx-auto max-w-3xl font-sans text-[clamp(2.4rem,5.2vw,4.2rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-ink">
            A studio to craft your digital flagship.
          </h1>

          {/* Fanned cards visual with floating @tags */}
          <div className="relative mx-auto mt-8 max-w-5xl">
            <span className="hidden sm:inline-block absolute -top-5 left-[12%] z-10 rounded-full bg-[#3b82f6] px-4 py-1 font-mono text-xs font-semibold text-white shadow-md">
              @mabbelle
            </span>
            <span className="hidden sm:inline-block absolute -top-3 right-[8%] z-10 rounded-full bg-[#65a38e] px-4 py-1 font-mono text-xs font-semibold text-white shadow-md">
              @imphal
            </span>
            <img
              src="/images/about-fan.webp"
              alt="Selected creative work by Mabbelle Studios"
              className="mx-auto w-full max-w-[960px] object-contain"
            />
          </div>

          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            We design and engineer custom websites, hospitality experiences, and software systems
            that feel unmistakable.
          </p>

          <div className="mt-5 flex items-center justify-center gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-ink px-6 py-2.5 text-xs font-semibold text-canvas transition-opacity hover:opacity-90"
            >
              Start a Project
            </Link>
            <Link
              to="/work"
              className="rounded-full border border-line/20 bg-surface px-6 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-line/40"
            >
              Read more
            </Link>
          </div>
        </div>
      </section>

      {/* Main About details */}
      <About hideHeader />

      {/* Next page teaser */}
      <section className="relative overflow-hidden py-20 border-t border-line/10 bg-surface">
        <NortheastMapBackdrop className="top-1/2 right-[-4%] w-[52%] max-w-[520px] -translate-y-1/2" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs text-muted uppercase tracking-wider">Next Step</span>
            <h3 className="text-2xl sm:text-3xl font-bold text-ink mt-1">
              Explore Our Capabilities &amp; Services
            </h3>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-deep text-white hover:bg-brand transition-colors"
          >
            View Services
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
