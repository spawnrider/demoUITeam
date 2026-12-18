import { DateTile } from '../DateTile/DateTile.tsx'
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
  className?: string
}

/** Ligne d'événement « Upcoming » (4:180), élément `<li>` à placer dans un `<ul>`. */
export function EventItem({ day, month, dateLabel, title, subtitle, className }: EventItemProps) {
  return (
    <li className={className ? `${styles.item} ${className}` : styles.item}>
      <DateTile day={day} month={month} label={dateLabel} />
      <div className={styles.text}>
        <span className={styles.title}>{title}</span>
        <span className={styles.subtitle}>{subtitle}</span>
      </div>
    </li>
  )
}
