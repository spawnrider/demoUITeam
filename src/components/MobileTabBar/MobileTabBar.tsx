import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import styles from './MobileTabBar.module.css'

export interface MobileTabBarItem {
  /** Identifiant comparé à `active`. */
  id: string
  icon: IconName
  label: string
  href: string
}

export interface MobileTabBarProps {
  items: MobileTabBarItem[]
  /** `id` de l'onglet courant (`aria-current="page"`). */
  active?: string
  /** Nom accessible de la navigation. */
  label?: string
  className?: string
}

/** Barre d'onglets du bas des écrans mobiles (Tab bar 17:560). */
export function MobileTabBar({ items, active, label = 'Main navigation', className }: MobileTabBarProps) {
  return (
    <nav className={className ? `${styles.bar} ${className}` : styles.bar} aria-label={label}>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <a className={styles.tab} href={item.href} aria-current={item.id === active ? 'page' : undefined}>
              <Icon name={item.icon} size={22} />
              <span className={styles.label}>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
