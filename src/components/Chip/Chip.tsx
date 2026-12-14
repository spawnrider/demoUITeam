import type { ReactNode } from 'react'
import styles from './Chip.module.css'

export type ChipTone = 'success' | 'brand'

export interface ChipProps {
  /** success : « On time » (24:847) · brand : pastille de rôle « Employee » (24:793). */
  tone: ChipTone
  children: ReactNode
  className?: string
}

/** Pastille de texte, sans point contrairement à StatusBadge. */
export function Chip({ tone, children, className }: ChipProps) {
  return (
    <span className={className ? `${styles.chip} ${className}` : styles.chip} data-tone={tone}>
      {children}
    </span>
  )
}
