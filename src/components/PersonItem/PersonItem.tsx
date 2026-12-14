import { Avatar } from '../Avatar/Avatar.tsx'
import styles from './PersonItem.module.css'

export interface PersonItemProps {
  /** Nom de la personne absente (« Vikram Shah »). */
  name: string
  /** Initiales de l'avatar (« VS »). */
  initials: string
  /** Type de congé (« Sick leave »). */
  leaveType: string
  /** Dates (« 14–15 Dec »). */
  dateLabel: string
  className?: string
}

/** Ligne « Who is out » (24:903, 24:909, 24:915), élément `<li>` à placer dans un `<ul>`. */
export function PersonItem({ name, initials, leaveType, dateLabel, className }: PersonItemProps) {
  return (
    <li className={className ? `${styles.item} ${className}` : styles.item}>
      {/* Le nom est déjà lu dans le texte : l'avatar est décoratif ici. */}
      <span className={styles.avatar} aria-hidden="true">
        <Avatar initials={initials} name={name} size={32} />
      </span>
      <div className={styles.text}>
        <span className={styles.name}>{name}</span>
        <span className={styles.meta}>
          {leaveType} · {dateLabel}
        </span>
      </div>
    </li>
  )
}
