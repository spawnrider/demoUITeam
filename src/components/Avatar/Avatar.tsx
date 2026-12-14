import styles from './Avatar.module.css'

export type AvatarSize = 32 | 36 | 40

export interface AvatarProps {
  /** Initiales affichées (ex. « PN »). */
  initials: string
  /** Nom complet de la personne, donné comme nom accessible. */
  name: string
  /** 32 : barre du haut, listes (24:800) · 36 : profil de la sidebar (0:727) · 40 : Style guide (23:957). */
  size?: AvatarSize
  className?: string
}

export function Avatar({ initials, name, size = 32, className }: AvatarProps) {
  return (
    <span
      className={className ? `${styles.avatar} ${className}` : styles.avatar}
      data-size={size}
      role="img"
      aria-label={name}
    >
      <span aria-hidden="true">{initials}</span>
    </span>
  )
}
