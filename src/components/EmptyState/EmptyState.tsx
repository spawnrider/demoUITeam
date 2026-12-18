import type { ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import styles from './EmptyState.module.css'

export interface EmptyStateProps {
  /** Icône 24 dans la pastille brand/50 (9:266 : `calendar-empty`). */
  icon: IconName
  title: ReactNode
  description?: ReactNode
  /** Action principale, en général un `Button` (« Apply for leave », 9:266). */
  action?: ReactNode
  /** Niveau du titre dans la page (h3 par défaut : l'état vide remplace le contenu d'une carte). */
  headingLevel?: 2 | 3 | 4
  className?: string
}

/** État vide (9:266) : pastille, titre, texte centré et action. */
export function EmptyState({ icon, title, description, action, headingLevel = 3, className }: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const

  return (
    <div className={className ? `${styles.emptyState} ${className}` : styles.emptyState}>
      <span className={styles.badge}>
        <Icon name={icon} size={24} />
      </span>
      <Heading className={styles.title}>{title}</Heading>
      {description && <p className={styles.description}>{description}</p>}
      {action}
    </div>
  )
}
