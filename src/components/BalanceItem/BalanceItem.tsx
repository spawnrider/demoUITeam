import { ProgressBar } from '../ProgressBar/ProgressBar.tsx'
import styles from './BalanceItem.module.css'

export type BalanceBar = 'used' | 'remaining'

export interface BalanceItemProps {
  /** Type de congé (« Casual leave »). */
  label: string
  /** Jours restants, affichés dans le libellé (« 8 of 12 days »). */
  remaining: number
  /** Droit total de la période. */
  total: number
  /** Jours pris ; par défaut `total - remaining`. */
  used?: number
  /**
   * Valeur représentée par la barre. Q3 (en attente d'arbitrage) : dans la maquette, la barre
   * montre les jours pris (107/320 ≈ 4/12) alors que le libellé montre le restant.
   */
  bar?: BalanceBar
  /** Unité affichée après le total. */
  unit?: string
  className?: string
}

/** Solde de congé (24:861, 24:867, 24:873) : libellé et valeur sur une ligne, barre dessous. */
export function BalanceItem({
  label,
  remaining,
  total,
  used = total - remaining,
  bar = 'used',
  unit = 'days',
  className,
}: BalanceItemProps) {
  const barValue = bar === 'used' ? used : remaining

  return (
    <div className={className ? `${styles.item} ${className}` : styles.item}>
      <div className={styles.row}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>
          {remaining} of {total} {unit}
        </span>
      </div>
      <ProgressBar
        value={barValue}
        max={total}
        label={`${label}, ${bar === 'used' ? 'used' : 'remaining'}`}
        valueText={`${barValue} of ${total} ${unit} ${bar === 'used' ? 'used' : 'remaining'}`}
      />
    </div>
  )
}
