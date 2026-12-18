import type { ChangeEventHandler } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import styles from './SearchField.module.css'

export type SearchFieldVariant = 'default' | 'toolbar'

export interface SearchFieldProps {
  placeholder?: string
  value?: string
  onChange?: ChangeEventHandler<HTMLInputElement>
  /** Nom accessible du champ ; par défaut le texte indicatif. */
  label?: string
  /** default : top bar (24:787) · toolbar : barre de filtres des tableaux (26:926, 10:617). */
  variant?: SearchFieldVariant
  className?: string
}

/**
 * Champ de recherche de la top bar (24:787) et des barres d'outils (26:926). Largeur fluide :
 * le parent la fixe (320 px dans la top bar, 280 ou 300 px dans une barre d'outils).
 * Dans la top bar, la cible de la recherche (champ ou palette) reste à décider (Q6).
 */
export function SearchField({
  placeholder = 'Search',
  value,
  onChange,
  label,
  variant = 'default',
  className,
}: SearchFieldProps) {
  const classes = [styles.field, variant === 'toolbar' && styles.toolbar, className].filter(Boolean).join(' ')

  return (
    <div className={classes} data-variant={variant}>
      <Icon name="search" size={16} />
      <input
        className={styles.input}
        type="search"
        placeholder={placeholder}
        aria-label={label ?? placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  )
}
