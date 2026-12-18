import type { CSSProperties, ReactNode } from 'react'
import styles from './FiltersBar.module.css'

export interface FiltersBarProps {
  /** Nom accessible du groupe de filtres. */
  label: string
  /**
   * Largeur du `SearchField` toolbar placé dans la barre : 300 (26:926) ou 280 (10:617).
   * Les filtres `Select` gardent la largeur de leur contenu.
   */
  searchWidth?: number
  /** Slots : `SearchField variant="toolbar"` puis `Select` (sm, md ou lg). */
  children: ReactNode
  className?: string
}

/** Barre de filtres au-dessus d'un tableau (6:406, 10:616, 26:925) : ligne, écart 8, centrée. */
export function FiltersBar({ label, searchWidth = 300, children, className }: FiltersBarProps) {
  const style = { '--filters-bar-search-width': `${searchWidth}px` } as CSSProperties

  return (
    <div
      role="group"
      aria-label={label}
      className={className ? `${styles.bar} ${className}` : styles.bar}
      style={style}
    >
      {children}
    </div>
  )
}
