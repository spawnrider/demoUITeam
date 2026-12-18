import { ProgressBar } from '../ProgressBar/ProgressBar.tsx'
import styles from './BalanceMeter.module.css'
import { isLowBalance } from './lowBalance.ts'

export interface BalanceMeterProps {
  /** Jours restants (« 8 »). */
  remaining: number
  /** Quota de la période (« 12 »). */
  total: number
  /** Nom accessible de la jauge (ex. « Casual leave balance, Priya Nair »). */
  label: string
  /** Unité lue par les lecteurs d'écran. */
  unit?: string
  /** Solde faible : valeur et barre en status/rejected-fg. Par défaut : restant ≤ 25 % du quota (Q8). */
  low?: boolean
  className?: string
}

/** Jauge de solde 10:651 : « 8 » 14 · 600 + « / 12 » 12, mini-barre 64 × 4 du restant, écart 5 ; faible 10:783. */
export function BalanceMeter({
  remaining,
  total,
  label,
  unit = 'days',
  low = isLowBalance(remaining, total),
  className,
}: BalanceMeterProps) {
  return (
    <div className={className ? `${styles.meter} ${className}` : styles.meter} data-low={low || undefined}>
      {/* Les chiffres sont repris par la barre (`aria-valuetext`) : ils sont masqués aux lecteurs d'écran. */}
      <span className={styles.value} aria-hidden="true">
        <span className={styles.remaining}>{remaining}</span>
        <span className={styles.total}>/ {total}</span>
      </span>
      <ProgressBar
        value={remaining}
        max={total}
        size="sm"
        tone={low ? 'danger' : 'default'}
        label={label}
        valueText={`${remaining} of ${total} ${unit} remaining${low ? ', low balance' : ''}`}
      />
    </div>
  )
}
