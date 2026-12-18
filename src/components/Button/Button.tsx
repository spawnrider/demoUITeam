import type { ButtonHTMLAttributes } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary : action principale (24:808, 24:855) · secondary / danger : fond surface (25:810, 6:582). */
  variant?: ButtonVariant
  /** sm : actions de ligne (6:192, icône 14) · md : par défaut · lg : action mobile (17:525). */
  size?: ButtonSize
  /** Icône décorative placée avant le libellé (ex. `plus`, 24:809) : 14 px en `sm`, 16 px sinon. */
  iconStart?: IconName
  /** Occupe toute la largeur du conteneur (« Check out », 24:855). */
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  iconStart,
  fullWidth = false,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    styles.button,
    size !== 'md' && styles[size],
    styles[variant],
    fullWidth && styles.fullWidth,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} data-variant={variant} data-size={size} {...rest}>
      {iconStart && <Icon name={iconStart} size={size === 'sm' ? 14 : 16} />}
      {children}
    </button>
  )
}
