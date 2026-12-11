import React, { useMemo, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, Clock } from 'lucide-react'

export interface Meeting {
  date: string
  time: string
}

interface MeetSchedulerProps {
  value: Meeting
  onChange: (next: Meeting) => void
}

const HAIRLINE = 'border-line/15'
const SLOTS = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00']
const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const MAX_DAYS_AHEAD = 60

const pad = (n: number) => String(n).padStart(2, '0')
const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`
const minutesOf = (time: string) => {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}
const prettyTime = (time: string) => {
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}:${pad(m)} ${suffix}`
}
const prettyDate = (value: string) => {
  if (!value) return ''
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

/** Today in India, so the calendar matches the hours we actually keep. */
function istToday() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const map: Record<string, string> = {}
  parts.forEach((part) => {
    if (part.type !== 'literal') map[part.type] = part.value
  })
  return {
    iso: `${map.year}-${map.month}-${map.day}`,
    minutes: Number(map.hour) * 60 + Number(map.minute),
  }
}

export const MeetScheduler: React.FC<MeetSchedulerProps> = ({ value, onChange }) => {
  const today = useMemo(() => istToday(), [])
  const [view, setView] = useState(() => {
    const [y, m] = (value.date || today.iso).split('-').map(Number)
    return { year: y, month: m - 1 }
  })

  const maxDate = useMemo(() => {
    const [y, m, d] = today.iso.split('-').map(Number)
    const limit = new Date(y, m - 1, d + MAX_DAYS_AHEAD)
    return iso(limit.getFullYear(), limit.getMonth(), limit.getDate())
  }, [today.iso])

  const first = new Date(view.year, view.month, 1)
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()
  const leading = (first.getDay() + 6) % 7 // Monday-first grid
  const cells: (number | null)[] = [
    ...Array.from({ length: leading }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  const monthLabel = first.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
  const canGoBack =
    view.year > Number(today.iso.slice(0, 4)) ||
    (view.year === Number(today.iso.slice(0, 4)) && view.month > Number(today.iso.slice(5, 7)) - 1)
  const canGoNext = iso(view.year, view.month, daysInMonth) < maxDate

  const shiftMonth = (delta: number) => {
    const next = new Date(view.year, view.month + delta, 1)
    setView({ year: next.getFullYear(), month: next.getMonth() })
  }

  const todayFull = today.minutes > minutesOf(SLOTS[SLOTS.length - 1]) - 60

  const dayState = (day: number) => {
    const date = iso(view.year, view.month, day)
    const weekday = new Date(view.year, view.month, day).getDay()
    const isPast = date < today.iso
    const tooFar = date > maxDate
    const closed = weekday === 0 // Sundays are the studio's pause
    const fullToday = date === today.iso && todayFull
    return {
      date,
      disabled: isPast || tooFar || closed || fullToday,
      closed,
      isToday: date === today.iso,
    }
  }

  const slotDisabled = (slot: string) =>
    value.date === today.iso ? minutesOf(slot) <= today.minutes + 60 : false

  const step: 'date' | 'time' | 'done' = !value.date ? 'date' : !value.time ? 'time' : 'done'

  /* ── Front · pick a day ─────────────────────────────────────────────── */
  const calendarPanel = (
    <div className="bg-canvas p-5 sm:p-6">
      <div className="mb-6 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          disabled={!canGoBack}
          aria-label="Previous month"
          className={`flex h-10 w-10 items-center justify-center border text-ink transition-colors hover:bg-ink hover:text-canvas disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink ${HAIRLINE}`}
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={() => shiftMonth(1)}
          disabled={!canGoNext}
          aria-label="Next month"
          className={`flex h-10 w-10 items-center justify-center border text-ink transition-colors hover:bg-ink hover:text-canvas disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink ${HAIRLINE}`}
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1.5" role="grid" aria-label="Choose a day for the call">
        {WEEKDAYS.map((day, i) => (
          <span
            key={`${day}-${i}`}
            className="pb-3 text-center font-mono text-[10px] uppercase tracking-wider text-muted"
            aria-hidden="true"
          >
            {day}
          </span>
        ))}

        {cells.map((day, i) => {
          if (day === null) return <span key={`blank-${i}`} aria-hidden="true" />
          const state = dayState(day)
          return (
            <button
              key={state.date}
              type="button"
              onClick={() => onChange({ date: state.date, time: '' })}
              disabled={state.disabled}
              aria-pressed={value.date === state.date}
              aria-label={`${prettyDate(state.date)}${state.closed ? ' — closed' : ''}`}
              className={`flex h-10 items-center justify-center border text-[13px] tabular-nums transition-colors sm:h-11 ${
                state.disabled
                  ? 'cursor-not-allowed border-transparent text-muted/35'
                  : 'border-transparent text-ink hover:border-line/30 hover:bg-line/[0.06]'
              } ${state.isToday ? 'font-bold underline decoration-gold decoration-2 underline-offset-4' : ''} ${HAIRLINE}`}
            >
              {day}
            </button>
          )
        })}
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-muted">
        Closed Sundays · past days unavailable
      </p>
    </div>
  )

  /* ── Back · pick a time ─────────────────────────────────────────────── */
  const timePanel = (
    <div className="bg-canvas p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
          {prettyDate(value.date)}
        </span>
        <button
          type="button"
          onClick={() => onChange({ date: '', time: '' })}
          className="font-mono text-[9px] uppercase tracking-wider text-muted underline underline-offset-4 hover:text-brand"
        >
          Change day
        </button>
      </div>

      <span className="mt-5 mb-3 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
        <Clock className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
        Pick a time
      </span>

      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Choose a time">
        {SLOTS.map((slot) => {
          const disabled = slotDisabled(slot)
          return (
            <button
              key={slot}
              type="button"
              onClick={() => onChange({ date: value.date, time: slot })}
              disabled={disabled}
              className={`border px-3 py-3 font-mono text-[12px] tracking-wider transition-colors ${
                disabled
                  ? 'cursor-not-allowed border-transparent text-muted/35'
                  : `text-ink hover:bg-ink hover:text-canvas ${HAIRLINE}`
              }`}
            >
              {prettyTime(slot)}
            </button>
          )
        })}
      </div>

      <p className="mt-4 min-h-[20px] font-mono text-[10px] uppercase tracking-wider text-muted">
        {value.date === today.iso && todayFull ? 'No times left today — change the day' : 'All times IST'}
      </p>
    </div>
  )

  return (
    <div className={`border bg-canvas ${HAIRLINE}`}>
      <div className={`flex items-center justify-between gap-3 border-b px-5 py-4 ${HAIRLINE}`}>
        <span className="flex items-center gap-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          {step === 'date' ? '1 · Pick a day' : step === 'time' ? '2 · Pick a time' : 'Meet set'}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">IST</span>
      </div>

      {step === 'done' ? (
        <div className="p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Your meet</p>
          <p className="mt-2 text-lg font-bold leading-tight text-ink">{prettyDate(value.date)}</p>
          <p className="mt-0.5 text-sm text-ink/80">{prettyTime(value.time)} IST</p>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 font-mono text-[9px] uppercase tracking-wider text-muted">
            <button
              type="button"
              onClick={() => onChange({ date: value.date, time: '' })}
              className="underline underline-offset-4 hover:text-brand"
            >
              Change time
            </button>
            <button
              type="button"
              onClick={() => onChange({ date: '', time: '' })}
              className="underline underline-offset-4 hover:text-brand"
            >
              Change day
            </button>
          </div>
        </div>
      ) : (
        <div className="flip-scene">
          <div key={step} className="flip-in">
            {step === 'date' ? calendarPanel : timePanel}
          </div>
        </div>
      )}

      <span className="sr-only" aria-live="polite">
        {step === 'time'
          ? `${prettyDate(value.date)} selected. Choose a time.`
          : step === 'done'
            ? `Meet set for ${prettyDate(value.date)} at ${prettyTime(value.time)} IST.`
            : ''}
      </span>
    </div>
  )
}

export default MeetScheduler
