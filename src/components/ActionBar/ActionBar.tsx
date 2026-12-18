import type { ReactNode } from 'react'
import styles from './ActionBar.module.css'

export interface ActionBarProps {
  /** Action principale de l'écran, en général un `Button size="lg" fullWidth` (17:628). */
  children: ReactNode
  className?: string
}

/** Barre d'action du bas des écrans mobiles (Action bar 17:627), à la place de la barre d'onglets. */
export function ActionBar({ children, className }: ActionBarProps) {
  return <div className={className ? `${styles.bar} ${className}` : styles.bar}>{children}</div>
}
