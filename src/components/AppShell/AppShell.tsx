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
  /**
   * Interlignes de la top bar et du contenu : `style-guide` (Dashboard 24:735, Attendance, Payslips)
   * ou `auto`, l'interligne automatique d'Inter des écrans My Leave 4:2 et Apply for leave 5:44.
   */
  leading?: 'style-guide' | 'auto'
  className?: string
}

/** Gabarit des écrans desktop (Employee / Dashboard 24:735) : sidebar à gauche, top bar et contenu à droite. */
export function AppShell({
  sidebar,
  topbar,
  children,
  sidebarLabel = 'Sidebar',
  leading = 'style-guide',
  className,
}: AppShellProps) {
  return (
    <div className={className ? `${styles.shell} ${className}` : styles.shell}>
      <aside className={styles.sidebar} aria-label={sidebarLabel}>
        {sidebar}
      </aside>
      {/* Les tokens `--font-*` sont redéfinis par `[data-leading='auto']` (tokens.css). */}
      <div className={styles.main} data-leading={leading === 'auto' ? 'auto' : undefined}>
        {topbar}
        {/* Zone défilante atteignable au clavier, même sans contrôle dans le contenu (axe scrollable-region-focusable). */}
        <main className={styles.content} tabIndex={0}>
          {children}
        </main>
      </div>
    </div>
  )
}
