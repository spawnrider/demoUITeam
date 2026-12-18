import type { ReactNode } from 'react'
import { Logo } from '../Logo/Logo.tsx'
import styles from './AuthLayout.module.css'

export interface AuthLayoutProps {
  /** Titre du panneau de marque (24:694, 44/52 · 600). */
  title: ReactNode
  /** Accroche sous le titre (24:695, 17 · 400, brand/50). */
  lead: ReactNode
  /** Mention en bas du panneau de marque (« © 2026 Cadence » 24:696). */
  footnote: ReactNode
  /** Contenu du panneau de droite, centré (formulaire de connexion 24:698). */
  children: ReactNode
}

/**
 * Mise en page de connexion 24:684 : panneau de marque brand/600 (24:685) et panneau de formulaire
 * (24:697), 2 × 720 px à 1440. Sous 1024 px, seul le panneau de formulaire reste affiché (Q4).
 */
export function AuthLayout({ title, lead, footnote, children }: AuthLayoutProps) {
  return (
    <div className={styles.layout}>
      <aside className={styles.brand} aria-label="Cadence">
        {/* Décorations 24:686 → 24:688 : trois disques translucides, sans signification. */}
        <span className={`${styles.decoration} ${styles.decorationTop}`} aria-hidden="true" />
        <span className={`${styles.decoration} ${styles.decorationLeft}`} aria-hidden="true" />
        <span className={`${styles.decoration} ${styles.decorationBottom}`} aria-hidden="true" />
        <Logo variant="inverse" className={styles.content} />
        <div className={`${styles.headline} ${styles.content}`}>
          <p className={styles.title}>{title}</p>
          <p className={styles.lead}>{lead}</p>
        </div>
        <p className={`${styles.footnote} ${styles.content}`}>{footnote}</p>
      </aside>
      <main className={styles.panel}>{children}</main>
    </div>
  )
}
