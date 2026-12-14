import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Card.module.css'

export type CardVariant = 'padded' | 'flush'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /**
   * padded : padding 20, écart 14 (Today 24:844, Leave balance 24:857, My requests 24:879) ·
   * flush : sans padding, l'en-tête et les lignes portent le leur (Who is out 24:899, Announcements 24:921).
   */
  variant?: CardVariant
  children: ReactNode
}

/** Carte du dashboard : fond surface, bordure default, rayon 12. S'étire dans une grille. */
export function Card({ variant = 'padded', className, children, ...rest }: CardProps) {
  const classes = [styles.card, styles[variant], className].filter(Boolean).join(' ')

  return (
    <section className={classes} data-variant={variant} {...rest}>
      {children}
    </section>
  )
}
