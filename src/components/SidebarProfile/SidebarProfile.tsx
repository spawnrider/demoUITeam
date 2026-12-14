import type { MouseEventHandler } from 'react'
import { Avatar } from '../Avatar/Avatar.tsx'
import { Icon } from '../Icon/Icon.tsx'
import styles from './SidebarProfile.module.css'

export interface SidebarProfileProps {
  name: string
  /** Intitulé de poste (« Product designer »). */
  role: string
  initials: string
  /** Rend la carte sous forme de `<button>`. Le menu suggéré par le chevron n'est pas dessiné (Q7). */
  onClick?: MouseEventHandler<HTMLButtonElement>
  className?: string
}

/** Carte de profil en bas de la sidebar (0:726). */
export function SidebarProfile({ name, role, initials, onClick, className }: SidebarProfileProps) {
  const classes = className ? `${styles.profile} ${className}` : styles.profile
  const content = (
    <>
      {/* Le nom est déjà lu dans le texte : l'avatar est décoratif ici. */}
      <span className={styles.avatar} aria-hidden="true">
        <Avatar initials={initials} name={name} size={36} />
      </span>
      <span className={styles.text}>
        <span className={styles.name}>{name}</span>
        <span className={styles.role}>{role}</span>
      </span>
      <Icon name="chevron-down" size={16} />
    </>
  )

  if (onClick) {
    return (
      <button type="button" className={classes} onClick={onClick}>
        {content}
      </button>
    )
  }

  return <div className={classes}>{content}</div>
}
