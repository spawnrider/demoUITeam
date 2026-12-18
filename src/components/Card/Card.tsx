import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Card.module.css'

export type CardVariant = 'padded' | 'spacious' | 'flush'
export type CardTone = 'default' | 'inverse'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /**
   * padded : padding 20, écart 14 (Today 24:844, Leave balance 24:857, My requests 24:879) ·
   * spacious : padding 24, écart 16 (formulaire 5:103, résumé 5:152, panneau 6:543) ·
   * flush : sans padding, l'en-tête et les lignes portent le leur (Who is out 24:899, Announcements 24:921).
   */
  variant?: CardVariant
  /** inverse : fond brand/600 et texte inverse (« Net pay » 25:1112). */
  tone?: CardTone
  children: ReactNode
}

/** Carte : fond surface, bordure default, rayon 12. S'étire dans une grille. */
export function Card({ variant = 'padded', tone = 'default', className, children, ...rest }: CardProps) {
  const classes = [styles.card, styles[variant], tone === 'inverse' && styles.inverse, className]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={classes} data-variant={variant} data-tone={tone} {...rest}>
      {children}
    </section>
  )
}
