import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import styles from './NavItem.module.css'

export interface NavItemProps {
  icon: IconName
  label: string
  href: string
  /** Page courante : fond brand-50 et `aria-current="page"`. */
  active?: boolean
  className?: string
}

/** Entrée de navigation de la sidebar (actif 0:693, inactif 0:700). */
export function NavItem({ icon, label, href, active = false, className }: NavItemProps) {
  return (
    <a
      className={className ? `${styles.item} ${className}` : styles.item}
      href={href}
      aria-current={active ? 'page' : undefined}
    >
      <Icon name={icon} size={20} />
      <span className={styles.label}>{label}</span>
    </a>
  )
}
