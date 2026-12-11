import React from 'react'
import { NORTHEAST_OUTLINE_PATH, NORTHEAST_OUTLINE_VIEWBOX } from './northeastIndiaOutline'

interface NortheastMapBackdropProps {
  className?: string
}

/**
 * Subtle Northeast India outline placed behind section content.
 */
export const NortheastMapBackdrop: React.FC<NortheastMapBackdropProps> = ({
  className = 'top-24 right-[-6%] w-[62%] max-w-[680px]',
}) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <svg
      viewBox={NORTHEAST_OUTLINE_VIEWBOX}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
      className={`absolute text-ink opacity-[0.07] dark:opacity-[0.11] ${className}`}
    >
      <path d={NORTHEAST_OUTLINE_PATH} vectorEffect="non-scaling-stroke" />
    </svg>
  </div>
)
