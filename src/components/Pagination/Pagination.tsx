import { Button } from '../Button/Button.tsx'
import styles from './Pagination.module.css'

export interface PaginationProps {
  /** Rang du premier élément affiché (à partir de 1). */
  from: number
  /** Rang du dernier élément affiché. */
  to: number
  total: number
  /** Nom des éléments au pluriel (« employees »). */
  unit: string
  onPrevious: () => void
  onNext: () => void
  /** Nom accessible de la navigation. */
  label?: string
  previousLabel?: string
  nextLabel?: string
  className?: string
}

/**
 * Pied de tableau paginé (10:908) : « Showing 1–8 of 62 employees » à gauche, Previous / Next
 * à droite. Les boutons sont désactivés aux bornes (état non dessiné, Q8 : opacité disabled).
 */
export function Pagination({
  from,
  to,
  total,
  unit,
  onPrevious,
  onNext,
  label = 'Pagination',
  previousLabel = 'Previous',
  nextLabel = 'Next',
  className,
}: PaginationProps) {
  return (
    <nav className={className ? `${styles.pagination} ${className}` : styles.pagination} aria-label={label}>
      <p className={styles.summary} aria-live="polite">
        Showing {from}–{to} of {total} {unit}
      </p>
      <div className={styles.buttons}>
        <Button variant="secondary" onClick={onPrevious} disabled={from <= 1}>
          {previousLabel}
        </Button>
        <Button variant="secondary" onClick={onNext} disabled={to >= total}>
          {nextLabel}
        </Button>
      </div>
    </nav>
  )
}
