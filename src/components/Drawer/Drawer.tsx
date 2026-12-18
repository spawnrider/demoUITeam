import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { IconButton } from '../IconButton/IconButton.tsx'
import styles from './Drawer.module.css'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export interface DrawerProps {
  /** Ouvert : le tiroir et son voile sont rendus dans `document.body`. */
  open: boolean
  /** Titre de l'en-tête (« Notifications »), nom accessible du dialogue. */
  title: string
  /** Fermeture demandée : bouton ×, Échap ou clic sur le voile (Q9). */
  onClose: () => void
  children: ReactNode
  /** Pied centré, sous le contenu (« Mark all as read », 26:1341). */
  footer?: ReactNode
  /** Nom accessible du bouton de fermeture. */
  closeLabel?: string
  className?: string
}

/**
 * Tiroir 26:1271 : 440 px à droite, pleine hauteur, bordure gauche, sans ombre, sur le voile 26:1270.
 * Dialogue modal : focus placé sur le tiroir à l'ouverture, piégé (Tab / Maj+Tab) puis rendu à
 * l'élément d'origine à la fermeture.
 */
export function Drawer({ open, title, onClose, children, footer, closeLabel = 'Close', className }: DrawerProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    panelRef.current?.focus()
    return () => {
      if (opener?.isConnected) opener.focus()
    }
  }, [open])

  if (!open) return null

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
      return
    }
    if (event.key !== 'Tab' || !panelRef.current) return
    const focusable = [...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (element) => !element.closest('[hidden]'),
    )
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (!first || !last) {
      event.preventDefault()
      return
    }
    const active = document.activeElement
    if (event.shiftKey && (active === first || active === panelRef.current)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <div className={styles.root}>
      {/* Scrim 26:1270 : text/primary à 45 %. Clic = fermeture ; Échap couvre le clavier. */}
      <div className={styles.scrim} aria-hidden="true" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={className ? `${styles.panel} ${className}` : styles.panel}
        onKeyDown={onKeyDown}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <IconButton icon="x" variant="ghost" label={closeLabel} onClick={onClose} />
        </div>
        <div className={styles.body}>{children}</div>
        {footer !== undefined && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
