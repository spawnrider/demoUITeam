import { Avatar } from '../Avatar/Avatar.tsx'
import styles from './UserChip.module.css'

export interface UserChipProps {
  name: string
  initials: string
  className?: string
}

/** Utilisateur connecté dans la top bar (24:799) : avatar 32 et nom. Non interactif (Q7). */
export function UserChip({ name, initials, className }: UserChipProps) {
  return (
    <div className={className ? `${styles.chip} ${className}` : styles.chip}>
      {/* Le nom est déjà lu dans le texte : l'avatar est décoratif ici. */}
      <span className={styles.avatar} aria-hidden="true">
        <Avatar initials={initials} name={name} size={32} />
      </span>
      <span className={styles.name}>{name}</span>
    </div>
  )
}
