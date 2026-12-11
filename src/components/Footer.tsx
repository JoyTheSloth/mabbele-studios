import React from 'react'
import { ArrowUp, ArrowUpRight, MapPin, Check } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { NortheastMapBackdrop } from './NortheastMapBackdrop'

const HAIRLINE = 'border-line/15'

const EXPLORE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Studio' },
  { to: '/services', label: 'Projects' },
  { to: '/work', label: 'Selected Work' },
  { to: '/process', label: '5-Step Process' },
  { to: '/contact', label: 'Contact Us' },
]

const BUILD_ITEMS: [string, string][] = [
  ['After Class', 'Deployed — campus discovery & RSVP platform'],
  ['Flatzy Kolkata', 'Deployed — verified rentals & roommate discovery'],
  ['Wyrcan Media', 'Deployed — digital atelier & creative media studio'],
  ['Hospitality & Systems', 'QR menus, booking flows & bespoke web apps'],
]

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()
  const { pathname } = useLocation()
  const showProjectCta = pathname !== '/contact'

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden bg-canvas text-ink" aria-label="Site footer">
      <NortheastMapBackdrop className="top-1/2 right-[-2%] w-[52%] max-w-[560px] -translate-y-1/2 !opacity-[0.22] dark:!opacity-[0.26]" />
      {showProjectCta && (
        <div className="relative z-10 border-t border-line/15">
          <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-brand">
                Start a conversation
              </span>
              <h3 className="mt-2 text-[clamp(1.6rem,3.4vw,2.5rem)] font-bold tracking-[-0.03em] text-ink">
                Have a project in mind? Let&apos;s talk.
              </h3>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-6 py-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-canvas transition-colors duration-300 hover:bg-transparent hover:text-ink"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
      {/* ─── Information cells ─── */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 pb-8 sm:px-6 lg:px-8">
        <div className={`grid gap-px border bg-line/15 md:grid-cols-12 ${HAIRLINE}`}>
          {/* Brand */}
          <div className="bg-canvas/35 p-7 md:col-span-6">
            <Link to="/" className="group inline-flex items-center gap-3">
              <span className={`flex h-10 w-10 items-center justify-center overflow-hidden border bg-surface p-1 ${HAIRLINE}`}>
                <img
                  src="/mabbele-logo.png"
                  alt="Mabbelle Studios Logo"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-ink">
                Mabbelle{' '}
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                  Studios
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              A bespoke digital design and software studio rooted in Northeast India. We build custom
              web platforms, hospitality experiences, and fast, modern software for growing businesses.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2 border-t pt-5 font-mono text-[11px] tracking-wider text-brand uppercase">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Imphal, Manipur · 7 Sisters, Northeast India</span>
            </div>
          </div>

          {/* Explore */}
          <div className="bg-canvas/35 p-7 md:col-span-3">
            <h4 className="mb-5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {EXPLORE_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="group flex items-center gap-2 text-[13px] text-ink/80 transition-colors hover:text-brand"
                  >
                    <span className="h-px w-3 bg-line/15 transition-all duration-300 group-hover:w-5 group-hover:bg-brand" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* What we build */}
          <div className="bg-canvas/35 p-7 md:col-span-3">
            <h4 className="mb-5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              What We Build
            </h4>
            <ul className="space-y-4">
              {BUILD_ITEMS.map(([title, detail]) => (
                <li key={title} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[3] text-leaf" aria-hidden="true" />
                  <span className="text-[13px] leading-snug">
                    <strong className="font-bold text-ink">{title}:</strong>{' '}
                    <span className="text-muted">{detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ─── Bottom bar ─── */}
        <div
          className={`mt-8 flex flex-col items-start justify-between gap-4 border px-6 py-5 sm:flex-row sm:items-center ${HAIRLINE}`}
        >
          <span className="font-mono text-[11px] tracking-wider text-muted uppercase">
            &copy; {currentYear} Mabbelle Studios · Imphal, Manipur
          </span>

          <div className="flex items-center gap-5">
            <span className="hidden font-mono text-[11px] tracking-wider text-muted uppercase sm:inline">
              Simple terms · Real working software
            </span>
            <button
              onClick={scrollToTop}
              className={`inline-flex cursor-pointer items-center gap-2 border bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-canvas ${HAIRLINE}`}
              aria-label="Scroll to top of page"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
