import type { ReactNode } from 'react'
import styles from './AppShell.module.css'

export interface AppShellProps {
  /** Navigation latérale (Sidebar 24:736), placée dans `<aside>`. */
  sidebar: ReactNode
  /** Barre supérieure (24:786). Rendue telle quelle : `TopBar` fournit déjà le landmark `<header>`. */
  topbar: ReactNode
  /** Contenu de la page, placé dans `<main>` (Content 24:803). */
  children: ReactNode
  /** Nom accessible du `<aside>`. */
  sidebarLabel?: string
  className?: string
}

/** Gabarit des écrans desktop (Employee / Dashboard 24:735) : sidebar à gauche, top bar et contenu à droite. */
export function AppShell({ sidebar, topbar, children, sidebarLabel = 'Sidebar', className }: AppShellProps) {
  return (
    <div className={className ? `${styles.shell} ${className}` : styles.shell}>
      <aside className={styles.sidebar} aria-label={sidebarLabel}>
        {sidebar}
      </aside>
      <div className={styles.main}>
        {topbar}
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  )
}
