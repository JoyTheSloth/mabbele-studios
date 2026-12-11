import React, { useState } from 'react'
import { Send, Check, AlertCircle, Copy, ArrowUpRight, Phone, ChevronDown } from 'lucide-react'
import { MeetScheduler, type Meeting } from './MeetScheduler'
import { NortheastMapBackdrop } from './NortheastMapBackdrop'

interface ContactProps {
  initialService?: string
}

const HAIRLINE = 'border-line/15'
const WHATSAPP_NUMBER = '918787702911'

const formatMeeting = (meeting: Meeting) => {
  if (!meeting.date || !meeting.time) return ''
  const [y, m, d] = meeting.date.split('-').map(Number)
  const day = new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const [h, min] = meeting.time.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${day} at ${hour}:${String(min).padStart(2, '0')} ${suffix} IST`
}

const FIELD_BASE =
  'w-full border bg-surface px-4 py-3 text-sm text-ink placeholder-muted/50 transition-colors focus:outline-none focus:border-brand'
const LABEL = 'mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink'

const PROJECT_INQUIRY_GROUPS = [
  {
    label: 'General',
    options: ['General Inquiry', 'Website', 'Application'],
  },
  {
    label: 'Part 01 — Websites',
    options: [
      'Custom-coded websites',
      'Café & restaurant pages',
      'Clinic & physician booking',
      'Salon & beauty parlour',
      'Menu cards',
    ],
  },
  {
    label: 'Part 02 — Systems',
    options: [
      'School ERP',
      'Custom admin panels',
      'Restaurant management',
      'QR menus & online orders',
      'Booking systems',
    ],
  },
  {
    label: 'Part 03 — Brand & support',
    options: [
      'Startup brand kit',
      'Posters & visiting cards',
      'Campaign pages',
      'WhatsApp client support',
      'Local business support',
    ],
  },
] as const

const ALL_INQUIRY_OPTIONS: string[] = PROJECT_INQUIRY_GROUPS.flatMap((g) => [...g.options])

export const Contact: React.FC<ContactProps> = ({ initialService }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: initialService || 'General Inquiry',
    description: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle')
  const [meeting, setMeeting] = useState<Meeting>({ date: '', time: '' })
  const [copied, setCopied] = useState(false)

  React.useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, projectType: initialService }))
    }
  }, [initialService])

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const formatBriefText = () =>
    [
      'Hi Mabbelle Studios,',
      ``,
      `I'm ${formData.name.trim()}.`,
      ``,
      `• Phone: ${formData.phone.trim() || '—'}`,
      `• Email: ${formData.email.trim()}`,
      `• Project: ${formData.projectType}`,
      `• Meeting: ${formatMeeting(meeting) || 'not needed right now'}`,
      ``,
      'Brief:',
      formData.description.trim(),
    ].join('\n')

  const buildWhatsAppHref = () =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatBriefText())}`

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formatBriefText())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      /* clipboard unavailable */
    }
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!formData.name.trim()) {
      errs.name = 'Please provide your name.'
    }
    if (formData.phone.trim() && formData.phone.replace(/\D/g, '').length < 7) {
      errs.phone = 'Please check this number.'
    }
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.'
    }
    if (!formData.description.trim()) {
      errs.description = 'Please include a short brief.'
    } else if (formData.description.trim().length < 15) {
      errs.description = 'A little more detail, please (15 characters or more).'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) {
      const firstError = document.querySelector('[aria-invalid="true"]')
      if (firstError instanceof HTMLElement) firstError.focus()
      return
    }
    const opened = window.open(buildWhatsAppHref(), '_blank', 'noopener,noreferrer')
    // If the browser blocked the tab, keep the brief on screen so it can still be sent.
    if (!opened) setStatus('submitted')
  }

  const errorText = (id: string, message?: string) =>
    message ? (
      <p
        id={id}
        role="alert"
        className="mt-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-red-500"
      >
        <AlertCircle className="h-3 w-3" /> {message}
      </p>
    ) : null

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:px-8"
      aria-label="Contact Mabbelle Studios"
    >
      <NortheastMapBackdrop />
      {/* ─── Section header ─── */}
      <div className={`mb-10 border-b pb-7 ${HAIRLINE}`}>
        <span className="mb-4 block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
          [ 02 — CONTACT ]
        </span>
        <h2 className="text-[2.1rem] font-extrabold uppercase leading-[0.98] tracking-[-0.04em] text-ink break-words sm:text-[3.1rem] md:text-[4rem] lg:text-[4.6rem]">
          Tell us what you need.
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          A few lines, or a 20-minute call.
        </p>
      </div>

      {status === 'submitted' ? (
        <div className={`border bg-canvas p-7 sm:p-9 ${HAIRLINE}`}>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center bg-leaf/15 text-leaf">
              <Check className="h-4 w-4 stroke-[3]" />
            </span>
            <h3 className="text-xl font-bold tracking-tight text-ink">Enquiry ready to send</h3>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Send it from your email app, or copy it.
          </p>

          <div className={`mt-7 border ${HAIRLINE}`}>
            {[
              ['Name', formData.name],
              ['Phone', formData.phone || '—'],
              ['Email', formData.email],
              ['Project Inquiry', formData.projectType],
              ['Brief', formData.description],
              ['Meeting', formatMeeting(meeting) || '—'],
            ].map(([label, value], i, arr) => (
              <div
                key={label}
                className={`grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-3 sm:items-start ${
                  i < arr.length - 1 ? `border-b ${HAIRLINE}` : ''
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {label}
                </span>
                <span className="break-words text-[13px] font-medium text-ink sm:col-span-2">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold-bright px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-wider text-deep transition-colors hover:bg-deep hover:text-gold-bright"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Open WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopyBrief}
              className={`inline-flex cursor-pointer items-center gap-2 border bg-surface px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-canvas ${HAIRLINE}`}
            >
              {copied ? <Check className="h-3.5 w-3.5 text-leaf" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              type="button"
              onClick={() => setStatus('idle')}
              className={`inline-flex cursor-pointer items-center gap-2 border bg-canvas px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-ink ${HAIRLINE}`}
            >
              <span>Edit</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className={`grid gap-px border bg-line/15 lg:grid-cols-12 ${HAIRLINE}`}>
            {/* ─── Left · who you are and what you need ─── */}
            <div className="bg-canvas p-7 sm:p-9 lg:col-span-7">
              <div className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-5 ${HAIRLINE}`}>
                <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">Your details</h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  <span className="text-gold">*</span> required
                </span>
              </div>

              {initialService && (
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-brand">
                  About: {formData.projectType}
                </p>
              )}

              <div className="mt-6 grid gap-5">
                <div>
                  <label htmlFor="name" className={LABEL}>
                    Name <span className="text-gold">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Jane Doe"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`${FIELD_BASE} ${errors.name ? 'border-red-500' : HAIRLINE}`}
                  />
                  {errorText('name-error', errors.name)}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className={LABEL}>
                      Phone <span className="font-normal text-muted normal-case">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+91 90000 00000"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={`${FIELD_BASE} ${errors.phone ? 'border-red-500' : HAIRLINE}`}
                    />
                    {errorText('phone-error', errors.phone)}
                  </div>

                  <div>
                    <label htmlFor="email" className={LABEL}>
                      Email <span className="text-gold">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="jane@school.edu"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`${FIELD_BASE} ${errors.email ? 'border-red-500' : HAIRLINE}`}
                    />
                    {errorText('email-error', errors.email)}
                  </div>
                </div>

                <div>
                  <label htmlFor="projectType" className={LABEL}>
                    Project Inquiry <span className="text-gold">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => updateField('projectType', e.target.value)}
                      className={`${FIELD_BASE} ${HAIRLINE} appearance-none cursor-pointer pr-10`}
                    >
                      {!ALL_INQUIRY_OPTIONS.includes(formData.projectType) && (
                        <option value={formData.projectType}>{formData.projectType}</option>
                      )}
                      {PROJECT_INQUIRY_GROUPS.map((group) => (
                        <optgroup key={group.label} label={group.label}>
                          {group.options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className={LABEL}>
                    Brief <span className="text-gold">*</span>
                  </label>
                  <textarea
                    id="description"
                    rows={6}
                    value={formData.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="What you need, and what to fix first."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'description-error' : undefined}
                    className={`${FIELD_BASE} resize-none ${
                      errors.description ? 'border-red-500' : HAIRLINE
                    }`}
                  />
                  {errorText('description-error', errors.description)}
                </div>
              </div>
            </div>

            {/* ─── Right · book a meet, then send ─── */}
            <div id="schedule" className="flex flex-col bg-canvas p-7 scroll-mt-24 sm:p-9 lg:col-span-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">Book a meet</h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  20 min · optional
                </span>
              </div>

              <div className="mt-5">
                <MeetScheduler value={meeting} onChange={setMeeting} />
              </div>

              <div className={`mt-6 border-t pt-6 lg:mt-auto ${HAIRLINE}`}>
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-gold-bright px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-deep transition-colors duration-300 hover:bg-deep hover:text-gold-bright active:scale-[0.995]"
                >
                  <span>Send on WhatsApp</span>
                  <Send className="h-4 w-4 stroke-[2.2]" />
                </button>
                <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  Opens WhatsApp with your details
                </p>
              </div>
            </div>
          </div>
        </form>
      )}
    </section>
  )
}

export default Contact
