import type { InputHTMLAttributes, ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import styles from './Checkbox.module.css'

export type CheckboxSize = 16 | 18

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Libellé cliquable placé à droite de la case (13 · 500, « Keep me signed in » 24:720). */
  label: ReactNode
  /** Côté de la case en px : 18 (connexion 24:721, par défaut, Q12) ou 16 (« Half day » 5:127). */
  size?: CheckboxSize
}

/** Case à cocher native, habillée : vide 5:127 (contour border/strong), cochée 24:721 (brand/600 + coche). */
export function Checkbox({ label, size = 18, className, ...rest }: CheckboxProps) {
  return (
    <label className={className ? `${styles.root} ${className}` : styles.root} data-size={size}>
      <input type="checkbox" className={styles.input} {...rest} />
      <span className={styles.box} aria-hidden="true">
        <Icon name="check" size={12} className={styles.check} />
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  )
}
