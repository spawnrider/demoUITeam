import styles from './Logo.module.css'

export type LogoVariant = 'default' | 'inverse'

export interface LogoProps {
  /** default : sidebar (0:686) · inverse : panneau de marque de la connexion (24:689). */
  variant?: LogoVariant
  className?: string
}

/** Logo Cadence : repère « C » décoratif et logotype, non interactif dans la maquette. */
export function Logo({ variant = 'default', className }: LogoProps) {
  const classes = [styles.logo, variant === 'inverse' && styles.inverse, className].filter(Boolean).join(' ')

  return (
    <div className={classes} data-variant={variant}>
      <span className={styles.mark} aria-hidden="true">
        C
      </span>
      <span className={styles.wordmark}>Cadence</span>
    </div>
  )
}
