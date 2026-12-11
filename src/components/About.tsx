import React, { useState, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Plus, Minus, School } from 'lucide-react'
import { Link } from 'react-router-dom'
import BounceCards from './BounceCards'

/** Painted width of the 380px stack, spread included. */
const STACK_PAINTED_WIDTH = 407

const subscribeViewport = (onStoreChange: () => void) => {
  let rafId = 0
  const handleResize = () => {
    if (rafId) return
    rafId = window.requestAnimationFrame(() => {
      rafId = 0
      onStoreChange()
    })
  }
  window.addEventListener('resize', handleResize, { passive: true })
  return () => {
    if (rafId) window.cancelAnimationFrame(rafId)
    window.removeEventListener('resize', handleResize)
  }
}

/** The banner clips overflow, so scale every linear dimension of the stack to
    whatever is left once the page and banner padding are accounted for. */
const getStackScale = () => {
  const vw = window.innerWidth
  const gutter = vw >= 640 ? 160 : 104
  const raw = Math.min(1, Math.max(0.5, (vw - gutter) / STACK_PAINTED_WIDTH))
  return Math.round(raw * 100) / 100
}

export const About: React.FC<{ hideHeader?: boolean }> = ({ hideHeader = false }) => {
  // Accordion state for process items
  const [openProcess, setOpenProcess] = useState<string | null>('discovery')
  const stackScale = useSyncExternalStore(subscribeViewport, getStackScale, () => 1)

  const toggleProcess = (id: string) => {
    setOpenProcess(prev => (prev === id ? null : id))
  }

  const processItems = [
    {
      index: '01',
      id: 'discovery',
      name: 'First Call & Planning',
      description:
        'A short call about what you need, which pages or features, and when. We agree the plan together — no surprises later.',
    },
    {
      index: '02',
      id: 'nda',
      name: 'NDA — Your Idea Stays Private',
      description:
        'Your ideas, business data and student records stay private. We sign a simple NDA before looking at anything sensitive.',
    },
    {
      index: '03',
      id: 'contract',
      name: 'Simple Contract',
      description:
        'A straightforward agreement listing what we build and when. Everything is yours once it is finished.',
    },
    {
      index: '04',
      id: 'kickoff',
      name: 'Work Starts',
      description:
        'Once the contract is signed we start building, and you see live progress as each part is finished — not at the end.',
    },
    {
      index: '05',
      id: 'delivery',
      name: 'Review & Launch',
      description:
        'We send live links as we build so you can click around and give feedback. Then we launch, hand over the files and passwords, and show you how to use it.',
    },
  ]



  return (
    <section 
      id="about" 
      className={`relative ${hideHeader ? 'pt-12 sm:pt-14' : 'pt-28 sm:pt-32'} pb-20 bg-canvas border-t border-line/8 overflow-hidden text-ink`}
      aria-label="About Mabbelle Studios"
    >
      {/* Editorial grid lines background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ─── Massive Editorial Banner Headline (Signal-A Style) ─── */}
        {!hideHeader && (
        <div className="mb-14 md:mb-18 pb-8 border-b border-line/15">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-brand font-bold mb-4">
              [ 01 — WHO WE ARE &amp; WHAT WE DO ]
            </span>
            <h2 className="text-[2.2rem] sm:text-[3.2rem] md:text-[4.2rem] lg:text-[4.8rem] font-black uppercase tracking-[-0.04em] leading-[0.98] text-ink break-words mb-5">
              Modern Websites &amp; Custom School Systems.
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-muted uppercase tracking-wider">
              <span>Bespoke Engineering Rooted in Imphal, Manipur</span>
              <span className="text-brand font-semibold">Northeast India (7 Sisters)</span>
            </div>
          </motion.div>
        </div>
        )}

        {hideHeader && (
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="block font-mono text-xs uppercase tracking-[0.2em] text-brand font-bold mb-2">
                [ 01 — WHO WE ARE &amp; WHAT WE DO ]
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-[-0.03em] leading-tight text-ink">
                Modern Websites &amp; Custom Systems.
              </h2>
            </div>
            <span className="font-mono text-xs text-muted uppercase tracking-wider">
              Imphal, Manipur · Northeast India
            </span>
          </div>
        )}

        {/* ─── Dual-Column Narrative: Real People + Practical Systems ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-8 sm:pt-10 border-t border-line/15 mb-28 md:mb-36">
          <div className="lg:col-span-5 font-mono text-xs text-muted uppercase tracking-wider space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-gold-bright font-bold">[ OUR PURPOSE ]</span>
              <span>Practical Solutions That Work</span>
            </div>
            <p className="text-sm font-sans normal-case text-ink font-medium leading-relaxed">
              Software should remove headaches, not add them. A first website or a school’s whole
              admin load — we build tools people actually enjoy using.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-8 text-base sm:text-lg lg:text-xl text-ink/85 leading-relaxed font-normal">
            <p>
              We work directly with business owners, founders and educators who want a strong web
              presence or software for their daily operations. Our focus now is schools: custom{' '}
              <strong className="font-semibold text-brand">School ERP systems</strong> for records,
              attendance, report cards, fees and parent communication.
            </p>
          </div>
        </div>



        {/* ─── School ERP Deep Dive Banner with BounceCards ─── */}
        <div className="mb-28 md:mb-36 p-8 sm:p-12 rounded-3xl border border-line/15 bg-surface text-ink shadow-xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Left Content */}
            <div className="max-w-2xl flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/25 text-xs font-mono uppercase tracking-wider text-brand mb-5">
                <School className="w-3.5 h-3.5" />
                <span>Made for Schools &amp; Colleges</span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-ink mb-4">
                One Simple App to Run Your Entire School.
              </h3>
              <p className="text-muted text-sm sm:text-base leading-relaxed mb-8">
                Paper registers, messy sheets and delayed fee follow-ups, gone. Attendance in
                seconds, instant WhatsApp alerts to parents, fees tracked automatically.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-line/15 font-mono text-xs">
                <div className="space-y-1">
                  <div className="text-muted uppercase text-[10px]">Student Records</div>
                  <div className="font-semibold text-ink">All in One Place</div>
                </div>
                <div className="space-y-1">
                  <div className="text-muted uppercase text-[10px]">School Fees</div>
                  <div className="font-semibold text-emerald-500">Easy Due Tracking</div>
                </div>
                <div className="space-y-1">
                  <div className="text-muted uppercase text-[10px]">Daily Attendance</div>
                  <div className="font-semibold text-brand">Instant Alerts</div>
                </div>
                <div className="space-y-1">
                  <div className="text-muted uppercase text-[10px]">Parent App</div>
                  <div className="font-semibold text-gold">Phone &amp; Web</div>
                </div>
              </div>
            </div>

            {/* Right Interactive BounceCards */}
            <div className="relative flex-shrink-0 flex items-center justify-center pt-4 lg:pt-0">
              <BounceCards
                images={[
                  {
                    src: '/projects/afterclass/preview.png',
                    alt: 'After Class campus discovery platform',
                  },
                  {
                    src: '/projects/samples/dashboard.webp',
                    alt: 'Studio operations and leads dashboard',
                  },
                  {
                    src: '/moksa-preview.webp',
                    alt: 'MOKSA Coffee House website',
                  },
                  {
                    src: '/projects/flatzy/desktop-01.png',
                    alt: 'Flatzy Kolkata property platform',
                  },
                  {
                    src: '/projects/wyrcan/preview.webp',
                    alt: 'Wyrcan Media digital atelier',
                  },
                ]}
                containerWidth={380 * stackScale}
                containerHeight={280 * stackScale}
                cardSize={150 * stackScale}
                spread={60 * stackScale}
                rotation={12}
                arc={-12}
                pushDistance={110 * stackScale}
                hoverScale={1.12}
                bounciness={0.65}
                animationDelay={0.3}
                animationStagger={0.07}
                borderWidth={4 * stackScale}
                borderColor="#FAF2EA"
                radius={20 * stackScale}
                shadow={true}
                enableHover={true}
              />
            </div>
          </div>
        </div>

        {/* ─── Process Accordion (Interactive Signal-A Style) ─── */}
        <div className="pt-12 border-t border-line/15 mb-28 md:mb-36">
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted mb-8">
            <span>[ 02 — HOW WE WORK TOGETHER ]</span>
            <span>Simple Steps · NDA · Contract</span>
          </div>

          <div className="divide-y divide-line/12 border-y border-line/12">
            {processItems.map((item) => {
              const isOpen = openProcess === item.id
              const panelId = `process-panel-${item.id}`
              return (
                <div key={item.id} className="py-5 transition-colors hover:bg-line/[0.04]">
                  <button
                    onClick={() => toggleProcess(item.id)}
                    className="w-full min-h-11 flex items-center justify-between text-left group rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand cursor-pointer"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <div className="flex items-center gap-6 sm:gap-12">
                      <span className="font-mono text-xs font-semibold text-brand tracking-widest">
                        {item.index}
                      </span>
                      <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-ink group-hover:text-brand transition-colors">
                        {item.name}
                      </h4>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-line/15 flex items-center justify-center text-ink group-hover:border-brand/50 group-hover:text-brand transition-colors">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pb-3 sm:pl-[4.5rem] md:pl-[6.5rem] max-w-3xl">
                          <p className="text-sm sm:text-base text-muted leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>

        {/* ─── Bottom CTA Bar ─── */}
        <div className="p-8 sm:p-10 rounded-2xl bg-surface border border-line/15 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-mono text-xs font-semibold text-brand uppercase tracking-wider">
              Need a website or customized school system?
            </span>
            <p className="text-sm sm:text-base font-semibold text-ink">
              Tell us what you need — we’ll walk you through a demo.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-deep text-white text-xs font-bold uppercase tracking-wider hover:bg-brand transition-colors whitespace-nowrap"
          >
            Get In Touch
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
        </div>

      </div>
    </section>
  )
}

export default About
