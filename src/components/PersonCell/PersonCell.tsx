import { Avatar } from '../Avatar/Avatar.tsx'
import styles from './PersonCell.module.css'

export type PersonCellSize = 'sm' | 'md'

export interface PersonCellProps {
  /** Nom de la personne (« Priya Nair »). */
  name: string
  /** Initiales de l'avatar (« PN »). */
  initials: string
  /** Ligne secondaire : département (6:200) ou e-mail (26:953). */
  secondary: string
  /**
   * sm : cellule des demandes 6:200 (interlignes auto, 17 / 15) ·
   * md : cellule des employés 26:953 (interlignes 20 / 16).
   */
  size?: PersonCellSize
  className?: string
}

/** Cellule « personne » des tableaux : avatar 32, nom 14 · 500, ligne 12, écart 10. */
export function PersonCell({ name, initials, secondary, size = 'md', className }: PersonCellProps) {
  return (
    <div className={className ? `${styles.cell} ${className}` : styles.cell} data-size={size}>
      {/* Le nom est déjà lu dans le texte : l'avatar est décoratif ici. */}
      <span className={styles.avatar} aria-hidden="true">
        <Avatar initials={initials} name={name} size={32} />
      </span>
      <div className={styles.text}>
        <span className={styles.name}>{name}</span>
        <span className={styles.secondary}>{secondary}</span>
      </div>
    </div>
  )
}
