import { Dot, type DotTypeTone } from '../Dot/Dot.tsx'
import styles from './CalendarLegend.module.css'

export interface CalendarLegendItem {
  type: DotTypeTone
  label: string
}

export interface CalendarLegendProps {
  items: CalendarLegendItem[]
  /** Mention finale sans point (« Dashed = pending »). */
  note?: string
  /** Nom accessible de la liste. */
  label?: string
  className?: string
}

/** Légende du calendrier (10:383) : points 10 px contourés et libellés 13, écart 16. */
export function CalendarLegend({ items, note, label = 'Legend', className }: CalendarLegendProps) {
  return (
    <div className={className ? `${styles.legend} ${className}` : styles.legend}>
      <ul className={styles.items} aria-label={label}>
        {items.map((item) => (
          <li key={item.type} className={styles.item}>
            <Dot tone={item.type} size={10} outlined />
            {item.label}
          </li>
        ))}
      </ul>
      {note && <p className={styles.note}>{note}</p>}
    </div>
  )
}
