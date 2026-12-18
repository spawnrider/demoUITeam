import type { ReactNode } from 'react'
import styles from './PageHeader.module.css'

export interface PageHeaderProps {
  /** Titre de la page (« Good morning, Priya »), rendu en `<h1>`. */
  title: string
  /** Ligne secondaire (« Monday, 14 December · Product design »). */
  subtitle?: string
  /** Fil d'Ariane affiché au-dessus du titre (`Breadcrumb`, 5:96). */
  breadcrumb?: ReactNode
  /**
   * Contenu aligné à droite : un ou plusieurs boutons (24:808, 25:815), alignés en haut et espacés
   * de 12, ou une légende (10:397).
   */
  actions?: ReactNode
  className?: string
}

/** En-tête de page (24:804, 5:96, 25:815, 10:397) : titres à gauche, actions à droite, centrés verticalement. */
export function PageHeader({ title, subtitle, breadcrumb, actions, className }: PageHeaderProps) {
  return (
    <header className={className ? `${styles.header} ${className}` : styles.header}>
      <div className={styles.titles}>
        {breadcrumb}
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </header>
  )
}
