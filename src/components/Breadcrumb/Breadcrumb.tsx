import styles from './Breadcrumb.module.css'

export interface BreadcrumbItem {
  label: string
  /** Lien vers la page parente ; absent pour la page courante. */
  href?: string
}

export interface BreadcrumbProps {
  /** Chemin de la racine à la page courante (dernier élément). */
  items: BreadcrumbItem[]
  /** Nom accessible de la navigation. */
  label?: string
  className?: string
}

/** Fil d'Ariane (5:97) : parents en text-secondary, séparateur « / », page courante en text-primary. */
export function Breadcrumb({ items, label = 'Breadcrumb', className }: BreadcrumbProps) {
  return (
    <nav className={className} aria-label={label}>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const current = index === items.length - 1
          return (
            <li key={`${index}-${item.label}`} className={styles.item}>
              {index > 0 && (
                <span className={styles.separator} aria-hidden="true">
                  /
                </span>
              )}
              {current ? (
                <span className={styles.current} aria-current="page">
                  {item.label}
                </span>
              ) : item.href !== undefined ? (
                <a className={styles.link} href={item.href}>
                  {item.label}
                </a>
              ) : (
                <span className={styles.link}>{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
