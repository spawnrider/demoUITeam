import type { ChangeEventHandler } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import styles from './SearchField.module.css'

export interface SearchFieldProps {
  placeholder?: string
  value?: string
  onChange?: ChangeEventHandler<HTMLInputElement>
  /** Nom accessible du champ ; par défaut le texte indicatif. */
  label?: string
  className?: string
}

/**
 * Champ de recherche de la top bar (24:787). Apparence seulement : la cible de la recherche
 * (champ ou palette) reste à décider (Q6).
 */
export function SearchField({
  placeholder = 'Search',
  value,
  onChange,
  label,
  className,
}: SearchFieldProps) {
  return (
    <div className={className ? `${styles.field} ${className}` : styles.field}>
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
