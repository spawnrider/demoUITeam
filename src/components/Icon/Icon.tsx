import { useId } from 'react'
import { glyphs, type IconName } from './glyphs.tsx'
import styles from './Icon.module.css'

export type IconSize = 12 | 14 | 16 | 18 | 20 | 22 | 24

export interface IconProps {
  name: IconName
  /** Taille en px : 12 (case à cocher 24:721), 14 (bouton `sm`), 16 (champ, bouton), 18 (action rapide), 20 (navigation, barre du haut), 22 (barres mobiles 17:562, 17:586), 24 (état vide 9:266). */
  size?: IconSize
  /** Nom accessible, seulement si l'icône porte du sens seule. Sinon l'icône est décorative. */
  title?: string
  className?: string
}

/** Icône au trait ; la couleur est héritée du parent (`currentColor`). */
export function Icon({ name, size = 20, title, className }: IconProps) {
  const titleId = useId()
  const a11y = title
    ? { role: 'img', 'aria-labelledby': titleId }
    : { 'aria-hidden': true, focusable: false }

  return (
    <svg
      className={className ? `${styles.icon} ${className}` : styles.icon}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      data-icon={name}
      {...a11y}
    >
      {title && <title id={titleId}>{title}</title>}
      {glyphs[name]}
    </svg>
  )
}
