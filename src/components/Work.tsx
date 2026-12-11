import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BTN, Label } from './ui'
import { NortheastMapBackdrop } from './NortheastMapBackdrop'

const HAIRLINE = 'border-line/15'

type Tag = 'Website' | 'System' | 'Booking' | 'Brand' | 'Support'

interface Capability {
  title: string
  detail: string
  tag: Tag
  /** Photograph or real screen from the studio's own work. */
  img: string
  /** Keeps repeated subjects from reading as duplicates. */
  pos?: string
}

const PARTS: { label: string; note: string; items: Capability[] }[] = [
  {
    label: 'Part 01 — Websites',
    note: 'Pages that do the selling',
    items: [
      {
        title: 'Custom-coded websites',
        detail: 'Hand-built in React, not a rented theme.',
        tag: 'Website',
        img: '/images/work/custom-websites.webp',
      },
      {
        title: 'Café & restaurant pages',
        detail: 'Hours, photographs, directions and the menu.',
        tag: 'Website',
        img: '/images/work/cafe-restaurant.webp',
      },
      {
        title: 'Clinic & physician booking',
        detail: 'Doctor profiles and real appointment slots.',
        tag: 'Booking',
        img: '/images/work/clinic-booking.webp',
      },
      {
        title: 'Salon & beauty parlour',
        detail: 'Service menu with booking and WhatsApp confirmation.',
        tag: 'Booking',
        img: '/images/work/salon-parlour.webp',
      },
      {
        title: 'Menu cards',
        detail: 'One file for the table and the screen.',
        tag: 'Website',
        img: '/images/work/menu-cards.webp',
      },
    ],
  },
  {
    label: 'Part 02 — Systems',
    note: 'The part that runs the business',
    items: [
      {
        title: 'School ERP',
        detail: 'Admissions, attendance, fees and parent portals.',
        tag: 'System',
        img: '/projects/samples/dashboard.webp',
      },
      {
        title: 'Custom admin panels',
        detail: 'Lists, roles and exports your team will use.',
        tag: 'System',
        img: '/projects/redemy/preview.webp',
      },
      {
        title: 'Restaurant management',
        detail: 'Tables, kitchen tickets and the day’s takings.',
        tag: 'System',
        img: '/moksa-preview.webp',
      },
      {
        title: 'QR menus & online orders',
        detail: 'Scan at the table, order, no commission.',
        tag: 'System',
        img: '/lazeez-preview.webp',
      },
      {
        title: 'Booking systems',
        detail: 'Slots, reminders, no double-booking.',
        tag: 'Booking',
        img: '/hamlet-preview.webp',
      },
    ],
  },
  {
    label: 'Part 03 — Brand & support',
    note: 'Everything around the build',
    items: [
      {
        title: 'Startup brand kit',
        detail: 'Logo, type, colour and the rules for using them.',
        tag: 'Brand',
        img: '/images/cap-brand-733d48.jpg',
      },
      {
        title: 'Posters & visiting cards',
        detail: 'Print-ready artwork for shopfront and counter.',
        tag: 'Brand',
        img: '/projects/afterclass/03.jpg',
        pos: '50% 35%',
      },
      {
        title: 'Campaign pages',
        detail: 'A landing page per offer, tracked and fast.',
        tag: 'Website',
        img: '/projects/samples/sohra.jpg',
        pos: '50% 40%',
      },
      {
        title: 'WhatsApp client support',
        detail: 'One inbox, the whole conversation kept.',
        tag: 'Support',
        img: '/projects/afterclass/preview.png',
        pos: '50% 25%',
      },
      {
        title: 'Local business support',
        detail: 'Listings, photographs, reviews, and a site that ranks.',
        tag: 'Support',
        img: '/projects/flatzy/desktop-01.png',
      },
    ],
  },
]

const Card: React.FC<{ item: Capability; index: number }> = ({ item, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: (index % 5) * 0.05 }}
    className="group flex flex-col overflow-hidden rounded-sm border border-line/15 bg-surface transition-colors duration-300 hover:border-line/35"
  >
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-deep">
      <img
        src={item.img}
        alt=""
        loading="lazy"
        style={{ objectPosition: item.pos ?? '50% 50%' }}
        className="h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
      />
      <span className="absolute top-2 left-2 bg-canvas/90 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink backdrop-blur-sm">
        {item.tag}
      </span>
    </div>
    <div className="flex flex-1 flex-col p-3.5">
      <h3 className="text-[13px] font-extrabold leading-tight tracking-tight text-ink">
        {item.title}
      </h3>
      <p className="mt-1.5 text-[11.5px] leading-snug text-muted">{item.detail}</p>
    </div>
  </motion.article>
)

export const Work: React.FC = () => {
  return (
    <section
      id="work"
      className="relative mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 sm:pt-28 lg:px-8"
      aria-label="What we can do for you"
    >
      <NortheastMapBackdrop />
      {/* ─── Header ─── */}
      <div className={`mb-12 border-b pb-8 ${HAIRLINE}`}>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <Label index="01">Capabilities</Label>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.2rem,5.6vw,4.2rem)] font-black uppercase leading-[0.94] tracking-[-0.045em] text-ink">
            What we can do for you.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
            Websites, booking systems and the back office behind them — built and coded in-house, one
            at a time. Fifteen things we ship, in three parts.
          </p>
        </motion.div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link to="/contact" className={BTN.primary}>
            Start a project
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </Link>
          <Link to="/services" className={BTN.ghost}>
            See the projects
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </Link>
        </div>
      </div>

      {/* ─── Three parts, five cards a line ─── */}
      <div className="space-y-14">
        {PARTS.map((part, pi) => (
          <div key={part.label}>
            <div
              className={`mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b pb-3 ${HAIRLINE}`}
            >
              <Label>{part.label}</Label>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                {part.note}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {part.items.map((item, i) => (
                <Card key={item.title} item={item} index={pi * 5 + i} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ─── Closing note ─── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className={`mt-16 grid gap-px border bg-line/15 sm:grid-cols-3 ${HAIRLINE}`}
      >
        {[
          ['One person, start to finish', 'No handoffs between design, build and launch.'],
          ['Coded, not assembled', 'No page builders, no rented themes, no monthly tax.'],
          ['Local first', 'Built for businesses in the Northeast, priced for them.'],
        ].map(([title, detail]) => (
          <div key={title} className="bg-surface px-6 py-6">
            <span className="block text-sm font-extrabold leading-snug tracking-tight text-ink">
              {title}
            </span>
            <span className="mt-1.5 block text-xs leading-relaxed text-muted">{detail}</span>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

export default Work
