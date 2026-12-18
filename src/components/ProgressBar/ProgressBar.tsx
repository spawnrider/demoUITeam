import styles from './ProgressBar.module.css'

export type ProgressBarSize = 'sm' | 'md'
export type ProgressBarTone = 'default' | 'danger'

export interface ProgressBarProps {
  value: number
  max?: number
  /** Nom accessible de la barre (ex. « Temps travaillé aujourd'hui »). */
  label: string
  /** Texte lu à la place du pourcentage (ex. « 3 h 47 sur 9 h »). */
  valueText?: string
  /** md : fluide, hauteur 8 (24:852) · sm : mini-barre 64 × 4 des soldes (10:655). */
  size?: ProgressBarSize
  /** danger : solde faible, remplissage status/rejected-fg (10:545). */
  tone?: ProgressBarTone
  className?: string
}

/** Barre de progression (24:852 fond, 24:853 remplissage), fluide en largeur ; mini-barre en `sm`. */
export function ProgressBar({
  value,
  max = 100,
  label,
  valueText,
  size = 'md',
  tone = 'default',
  className,
}: ProgressBarProps) {
  const clamped = Math.min(Math.max(value, 0), max)
  const ratio = max > 0 ? clamped / max : 0
  const classes = [styles.track, size === 'sm' && styles.sm, tone === 'danger' && styles.danger, className]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={classes}
      data-size={size}
      data-tone={tone}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      aria-valuetext={valueText}
    >
      <div className={styles.fill} style={{ width: `${ratio * 100}%` }} />
    </div>
  )
}
