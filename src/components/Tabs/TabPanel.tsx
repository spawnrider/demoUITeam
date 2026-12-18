import type { ReactNode } from 'react'
import { tabId, tabPanelId } from './tabIds.ts'

export interface TabPanelProps {
  /** Même préfixe que `Tabs`. */
  idPrefix: string
  /** `id` de l'onglet associé. */
  id: string
  /** `value` courant de `Tabs` : le panneau est masqué s'il ne correspond pas. */
  value: string
  children: ReactNode
  className?: string
}

/** Panneau associé à un onglet de `Tabs` (`role="tabpanel"`). */
export function TabPanel({ idPrefix, id, value, children, className }: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      id={tabPanelId(idPrefix, id)}
      aria-labelledby={tabId(idPrefix, id)}
      hidden={id !== value}
      tabIndex={0}
      className={className}
    >
      {children}
    </div>
  )
}
