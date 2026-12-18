import { Button } from '../Button/Button.tsx'
import { IconButton } from '../IconButton/IconButton.tsx'
import styles from './MonthSwitcher.module.css'

export interface MonthSwitcherProps {
  /** Mois affiché, déjà formaté (« December 2026 »). Annoncé aux lecteurs d'écran à chaque changement. */
  month: string
  onPrevious?: () => void
  onNext?: () => void
  /** « Today » : revient au mois de la date du jour (Q8). */
  onToday?: () => void
  previousLabel?: string
  nextLabel?: string
  todayLabel?: string
  className?: string
}

/** Sélecteur de mois (10:402) : ‹, mois 16 · 600, ›, puis « Today » ; écart 8. */
export function MonthSwitcher({
  month,
  onPrevious,
  onNext,
  onToday,
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  todayLabel = 'Today',
  className,
}: MonthSwitcherProps) {
  return (
    <div className={className ? `${styles.switcher} ${className}` : styles.switcher}>
      <IconButton icon="chevron-left" label={previousLabel} onClick={onPrevious} />
      <p className={styles.month} aria-live="polite">
        {month}
      </p>
      <IconButton icon="chevron-right" label={nextLabel} onClick={onNext} />
      <Button variant="secondary" onClick={onToday}>
        {todayLabel}
      </Button>
    </div>
  )
}
