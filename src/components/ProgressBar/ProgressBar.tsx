import styles from './ProgressBar.module.css'

export interface ProgressBarProps {
  value: number
  max?: number
  /** Nom accessible de la barre (ex. « Temps travaillé aujourd'hui »). */
  label: string
  /** Texte lu à la place du pourcentage (ex. « 3 h 47 sur 9 h »). */
  valueText?: string
  className?: string
}

/** Barre de progression (24:852 fond, 24:853 remplissage), fluide en largeur. */
export function ProgressBar({ value, max = 100, label, valueText, className }: ProgressBarProps) {
  const clamped = Math.min(Math.max(value, 0), max)
  const ratio = max > 0 ? clamped / max : 0

  return (
    <div
      className={className ? `${styles.track} ${className}` : styles.track}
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
