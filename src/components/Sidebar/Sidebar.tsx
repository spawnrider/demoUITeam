import { useId, type MouseEventHandler } from 'react'
import type { IconName } from '../Icon/glyphs.tsx'
import { NavItem } from '../NavItem/NavItem.tsx'
import { SidebarProfile } from '../SidebarProfile/SidebarProfile.tsx'
import styles from './Sidebar.module.css'

export interface SidebarItem {
  /** Identifiant comparé à `active`. */
  id: string
  icon: IconName
  label: string
  href: string
}

export interface SidebarUser {
  name: string
  /** Intitulé de poste (« Product designer »). */
  role: string
  initials: string
}

export interface SidebarProps {
  /** Entrées du groupe « Menu ». La variante HR (22:881) en a d'autres, d'où la liste en prop. */
  items: SidebarItem[]
  /** `id` de l'entrée courante (`aria-current="page"`). */
  active?: string
  /** Entrées du bas, au-dessus du profil (« Help and support », sans état actif dans la maquette, Q10). */
  footerItems?: SidebarItem[]
  user: SidebarUser
  /** Rend la carte de profil cliquable ; le menu suggéré par le chevron n'est pas dessiné (Q7). */
  onUserClick?: MouseEventHandler<HTMLButtonElement>
  /** Libellé du groupe d'entrées, affiché en majuscules (0:691). */
  groupLabel?: string
  /** Nom accessible de la navigation. */
  label?: string
  className?: string
}

/** Sidebar de l'application (Sidebar / Employee 22:700, instance du dashboard 24:736). */
export function Sidebar({
  items,
  active,
  footerItems = [],
  user,
  onUserClick,
  groupLabel = 'Menu',
  label = 'Main navigation',
  className,
}: SidebarProps) {
  const groupId = useId()

  return (
    <div className={className ? `${styles.sidebar} ${className}` : styles.sidebar}>
      {/* Logo (0:686) : repère « C » et logotype, non interactifs dans la maquette. */}
      <div className={styles.logo}>
        <span className={styles.mark} aria-hidden="true">
          C
        </span>
        <span className={styles.brand}>Cadence</span>
      </div>

      <nav className={styles.nav} aria-label={label}>
        <span id={groupId} className={styles.groupLabel}>
          {groupLabel}
        </span>
        <ul className={styles.list} aria-labelledby={groupId}>
          {items.map((item) => (
            <li key={item.id}>
              <NavItem icon={item.icon} label={item.label} href={item.href} active={item.id === active} />
            </li>
          ))}
        </ul>
        {footerItems.length > 0 && (
          <ul className={`${styles.list} ${styles.footer}`}>
            {footerItems.map((item) => (
              <li key={item.id}>
                <NavItem icon={item.icon} label={item.label} href={item.href} active={item.id === active} />
              </li>
            ))}
          </ul>
        )}
      </nav>

      <SidebarProfile name={user.name} role={user.role} initials={user.initials} onClick={onUserClick} />
    </div>
  )
}
