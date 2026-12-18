import type { ReactNode } from 'react'
import styles from './Chip.module.css'

export type ChipTone = 'success' | 'brand' | 'warning' | 'neutral'
export type ChipWeight = 'medium' | 'semibold'

export interface ChipProps {
  /**
   * success : « On time » (24:847), « Active » (26:963) · brand : rôle « Employee » (24:793), « On leave » (26:1058) ·
   * warning : « Late » (25:888), « Probation » (26:1096) · neutral : « In progress » (25:864).
   */
  tone: ChipTone
  /**
   * Graisse du texte 12 px : semibold pour la pastille de rôle (24:794), medium pour les statuts.
   * Par défaut : semibold pour `brand`, medium pour les autres tons.
   */
  weight?: ChipWeight
  children: ReactNode
  className?: string
}

/** Pastille de texte, sans point contrairement à StatusBadge. */
export function Chip({ tone, weight = tone === 'brand' ? 'semibold' : 'medium', children, className }: ChipProps) {
  return (
    <span
      className={className ? `${styles.chip} ${className}` : styles.chip}
      data-tone={tone}
      data-weight={weight}
    >
      {children}
    </span>
  )
}
