import type { ReactNode } from 'react'
import styles from './MobileShell.module.css'

export interface MobileShellProps {
  /** Barre du haut (`MobileAppBar` 17:485 ou 17:584). Rendue telle quelle : elle fournit le landmark `<header>`. */
  appBar: ReactNode
  /** Barre du bas : `MobileTabBar` (17:560) ou `ActionBar` (17:627). */
  bottomBar?: ReactNode
  /** Contenu de l'écran, placé dans `<main>` (Content 17:494). */
  children: ReactNode
  className?: string
}

/** Gabarit des écrans mobiles (17:484, 17:583) : barre du haut, contenu défilant, barre du bas. */
export function MobileShell({ appBar, bottomBar, children, className }: MobileShellProps) {
  return (
    // Interligne automatique d'Inter des écrans mobiles : les tokens `--font-*` sont redéfinis par
    // `[data-leading='auto']` (tokens.css), comme sur My Leave 4:2 desktop.
    <div className={className ? `${styles.shell} ${className}` : styles.shell} data-leading="auto">
      {appBar}
      <main className={styles.content}>{children}</main>
      {bottomBar}
    </div>
  )
}
