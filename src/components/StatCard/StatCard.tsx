import { useId } from 'react'
import { Dot, type DotTone } from '../Dot/Dot.tsx'
import { ProgressBar } from '../ProgressBar/ProgressBar.tsx'
import { Skeleton } from '../Skeleton/Skeleton.tsx'
import styles from './StatCard.module.css'

export type StatCardSize = 'md' | 'compact'

export interface StatCardProgress {
  value: number
  max: number
  /** Nom accessible de la barre ; par défaut, le libellé de la carte. */
  label?: string
  /** Texte lu à la place du pourcentage (ex. « 4 of 12 days used »). */
  valueText?: string
}

export interface StatCardProps {
  /** Libellé (« Casual leave », « Present »). */
  label: string
  /** Valeur principale (« 8 », « 9 days »). */
  value?: string | number
  /** Unité à droite de la valeur, alignée en bas (« days left », « left »). */
  unit?: string
  /**
   * Ton du point devant le libellé : carte de statistique 25:820 (point 8, écart 8, interlignes fixes).
   * Sans point : carte de solde 4:63 (écart 12, interlignes auto).
   */
  indicator?: DotTone
  /** Barre de progression sous la valeur (4:68, 17:502). */
  progress?: StatCardProgress
  /** Légende sous la valeur ou la barre (« 4 of 12 days used », « No yearly limit »). */
  caption?: string
  /** md : 4:63, 4:87, 25:820 · compact : carte de solde mobile 17:497. */
  size?: StatCardSize
  /** Squelette de chargement 9:356, sans contenu. */
  loading?: boolean
  className?: string
}

/** Carte de chiffre clé : solde (4:63), sans barre (4:87), statistique (25:820), mobile (17:497), chargement (9:356). */
export function StatCard({
  label,
  value,
  unit,
  indicator,
  progress,
  caption,
  size = 'md',
  loading = false,
  className,
}: StatCardProps) {
  const labelId = useId()
  const classes = [styles.card, className].filter(Boolean).join(' ')
  const kind = indicator ? 'stat' : 'balance'

  if (loading) {
    // 9:356 : 4 blocs (libellé 110 × 14, valeur 70 × 32, barre étirée × 8, légende 130 × 10).
    return (
      <div className={classes} data-size={size} data-kind="balance" role="group" aria-label={label} aria-busy="true">
        <Skeleton width={110} height={14} />
        <Skeleton width={70} height={32} />
        <Skeleton height={8} />
        <Skeleton width={130} height={10} />
      </div>
    )
  }

  return (
    <div className={classes} data-size={size} data-kind={kind} role="group" aria-labelledby={labelId}>
      <p className={styles.label} id={labelId}>
        {indicator && <Dot tone={indicator} />}
        {label}
      </p>
      <p className={styles.value}>
        <span className={styles.number}>{value}</span>
        {unit && <span className={styles.unit}>{unit}</span>}
      </p>
      {progress && (
        <ProgressBar
          className={styles.bar}
          value={progress.value}
          max={progress.max}
          label={progress.label ?? label}
          valueText={progress.valueText}
        />
      )}
      {caption && <p className={styles.caption}>{caption}</p>}
    </div>
  )
}
