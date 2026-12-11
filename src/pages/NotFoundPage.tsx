import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft } from 'lucide-react'
import { BTN, Label } from '../components/ui'

export const NotFoundPage: React.FC = () => {
  return (
    <section
      className="relative mx-auto max-w-7xl px-4 pt-28 pb-24 sm:px-6 sm:pt-32 lg:px-8"
      aria-label="Page not found"
    >
      <Label index="404">Route not found</Label>

      <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,6vw,4.6rem)] font-black uppercase leading-[0.94] tracking-[-0.045em] text-ink">
        This page doesn’t exist.
      </h1>

      <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
        It may have moved. The work, the process and the contact page are all one tap away.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link to="/" className={BTN.primary}>
          <ChevronLeft className="h-3.5 w-3.5" />
          Back to home
        </Link>
        <Link to="/services" className={BTN.ghost}>
          See the projects
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        <Link to="/contact" className={BTN.text}>
          Talk to us
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
