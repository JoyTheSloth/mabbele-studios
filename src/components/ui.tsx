import React from 'react'

/* ────────────────────────────────────────────────────────────────
   Shared primitives. One vocabulary for every page: a numbered
   label, a display headline, one line of context, a hairline.
──────────────────────────────────────────────────────────────── */

export const BTN = {
  /** Filled: the single most important action on a screen. */
  primary:
    'inline-flex items-center justify-center gap-2 bg-ink px-6 py-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-canvas transition-colors duration-300 hover:bg-brand hover:text-ink',
  /** Hairline: a second action beside the first. */
  ghost:
    'inline-flex items-center justify-center gap-2 border border-line/25 px-6 py-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-canvas',
  /** Text: inline navigation inside a paragraph or list. */
  text:
    'inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink underline-offset-4 transition-colors hover:text-brand hover:underline',
}

export const Label: React.FC<{ index?: string; children: React.ReactNode; tone?: 'brand' | 'muted' }> = ({
  index,
  children,
  tone = 'brand',
}) => (
  <span
    className={`block font-mono text-[10px] font-bold uppercase tracking-[0.28em] ${
      tone === 'brand' ? 'text-brand' : 'text-muted'
    }`}
  >
    {index ? `${index} // ` : ''}
    {children}
  </span>
)

interface PageHeaderProps {
  index: string
  label: string
  title: React.ReactNode
  lede?: string
  aside?: React.ReactNode
  actions?: React.ReactNode
  tone?: 'light' | 'dark'
  className?: string
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  index,
  label,
  title,
  lede,
  aside,
  actions,
  tone = 'light',
  className = '',
}) => {
  const dark = tone === 'dark'
  return (
    <div className={`border-b pb-8 ${dark ? 'border-ink/15' : 'border-line/15'} ${className}`}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <Label index={index} tone={dark ? 'muted' : 'brand'}>
            {label}
          </Label>
          <h1
            className={`mt-4 text-[clamp(2.1rem,5.4vw,4.4rem)] font-black uppercase leading-[0.96] tracking-[-0.045em] break-words ${
              dark ? 'text-ink' : 'text-ink'
            }`}
          >
            {title}
          </h1>
        </div>
        {aside && <div className="shrink-0 sm:max-w-[15rem]">{aside}</div>}
      </div>

      {lede && (
        <p
          className={`mt-5 max-w-2xl text-sm leading-relaxed sm:text-base ${
            dark ? 'text-muted' : 'text-muted'
          }`}
        >
          {lede}
        </p>
      )}

      {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  )
}

export default PageHeader
