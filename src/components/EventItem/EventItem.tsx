import { DateTile, type DateTileSize } from '../DateTile/DateTile.tsx'
import styles from './EventItem.module.css'

export interface EventItemProps {
  /** Jour du mois (« 18 »). */
  day: number | string
  /** Mois abrégé (« Dec »), affiché en majuscules par DateTile. */
  month: string
  /** Date complète lue par les lecteurs d'écran (« 18 December 2026 »). */
  dateLabel?: string
  /** Titre (« Casual leave · 2 days »). */
  title: string
  /** Sous-titre (« Pending approval »). */
  subtitle: string
  /** md : padding 14/20, pavé 48 (4:180) · sm : padding 12/20, pavé 44 (jours fériés 10:1070). */
  size?: DateTileSize
  className?: string
}

/** Ligne d'événement « Upcoming » (4:180), élément `<li>` à placer dans un `<ul>`. */
export function EventItem({ day, month, dateLabel, title, subtitle, size = 'md', className }: EventItemProps) {
  return (
    <li className={className ? `${styles.item} ${className}` : styles.item} data-size={size}>
      <DateTile day={day} month={month} label={dateLabel} size={size} />
      <div className={styles.text}>
        <span className={styles.title}>{title}</span>
        <span className={styles.subtitle}>{subtitle}</span>
      </div>
    </li>
  )
}
