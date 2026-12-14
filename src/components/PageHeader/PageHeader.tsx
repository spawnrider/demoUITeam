import type { ReactNode } from 'react'
import styles from './PageHeader.module.css'

export interface PageHeaderProps {
  /** Titre de la page (« Good morning, Priya »), rendu en `<h1>`. */
  title: string
  /** Ligne secondaire (« Monday, 14 December · Product design »). */
  subtitle?: string
  /** Actions alignées à droite (bouton « Apply for leave » 24:808). */
  actions?: ReactNode
  className?: string
}

/** En-tête de page (24:804) : titres à gauche, actions à droite, centrés verticalement. */
export function PageHeader({ title, subtitle, actions, className }: PageHeaderProps) {
  return (
    <header className={className ? `${styles.header} ${className}` : styles.header}>
      <div className={styles.titles}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </header>
  )
}
