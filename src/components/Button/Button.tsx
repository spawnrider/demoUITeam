import type { ButtonHTMLAttributes } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'danger'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary : action principale (24:808, 24:855) · secondary / danger : Style guide (23:942, 23:944). */
  variant?: ButtonVariant
  /** Icône décorative de 16 px placée avant le libellé (ex. `plus`, 24:809). */
  iconStart?: IconName
  /** Occupe toute la largeur du conteneur (« Check out », 24:855). */
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  iconStart,
  fullWidth = false,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = [styles.button, styles[variant], fullWidth && styles.fullWidth, className]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} data-variant={variant} {...rest}>
      {iconStart && <Icon name={iconStart} size={16} />}
      {children}
    </button>
  )
}
