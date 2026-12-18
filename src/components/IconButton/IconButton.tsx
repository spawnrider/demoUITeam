import type { ButtonHTMLAttributes } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import styles from './IconButton.module.css'

export type IconButtonVariant = 'outline' | 'ghost'

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> {
  icon: IconName
  /** Nom accessible (obligatoire) : le bouton n'a pas de libellé visible. */
  label: string
  /**
   * outline : 36 × 36, fond bg/surface, contour border/strong, icône 16 text/primary (‹ › 10:403).
   * ghost : 32 × 32, sans fond ni contour, icône 18 text/secondary (fermeture 26:1274).
   */
  variant?: IconButtonVariant
}

export function IconButton({
  icon,
  label,
  variant = 'outline',
  type = 'button',
  className,
  ...rest
}: IconButtonProps) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ')

  return (
    <button type={type} className={classes} data-variant={variant} aria-label={label} {...rest}>
      <Icon name={icon} size={variant === 'ghost' ? 18 : 16} />
    </button>
  )
}
