import styles from './DateTile.module.css'

export type DateTileSize = 'md' | 'sm'

export interface DateTileProps {
  /** Jour du mois (« 18 »). */
  day: number | string
  /** Mois abrégé (« Dec »), affiché en majuscules. */
  month: string
  /** Date complète lue par les lecteurs d'écran (ex. « 18 December 2026 »). Par défaut : jour + mois. */
  label?: string
  /** md : 48 × 48, jour 16 (4:181) · sm : 44 × 44, jour 15 (jours fériés 10:1071). */
  size?: DateTileSize
  className?: string
}

/** Pavé date 4:181 (48 × 48, brand/50, rayon 8) : jour 16 · 600, mois 10 · 500 en majuscules. */
export function DateTile({ day, month, label, size = 'md', className }: DateTileProps) {
  return (
    <span
      className={className ? `${styles.tile} ${className}` : styles.tile}
      data-size={size}
      role="img"
      aria-label={label ?? `${day} ${month}`}
    >
      <span className={styles.day} aria-hidden="true">
        {day}
      </span>
      <span className={styles.month} aria-hidden="true">
        {month}
      </span>
    </span>
  )
}
