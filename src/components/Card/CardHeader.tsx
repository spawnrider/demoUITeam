import type { ReactNode } from 'react'
import styles from './Card.module.css'

export interface CardHeaderProps {
  /** Titre de la carte (Subtitle / 16). */
  title: string
  /** Élément aligné à droite : TextLink (« View all » 24:860) ou Chip (« On time » 24:847). */
  action?: ReactNode
  /** Niveau du titre dans la page ; 2 sous le titre de page (PageHeader). */
  headingLevel?: 2 | 3
  /** Identifiant du titre, à passer en `aria-labelledby` à la Card. */
  titleId?: string
  className?: string
}

/** En-tête de carte (24:845, 24:858, 24:880, 24:900, 24:922) : titre à gauche, action à droite. */
export function CardHeader({
  title,
  action,
  headingLevel = 2,
  titleId,
  className,
}: CardHeaderProps) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2'

  return (
    <div className={className ? `${styles.header} ${className}` : styles.header}>
      <Heading id={titleId} className={styles.title}>
        {title}
      </Heading>
      {action}
    </div>
  )
}
