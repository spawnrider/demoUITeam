import type { ReactNode } from 'react'
import { Toast, type ToastTone } from './Toast.tsx'
import styles from './Toast.module.css'

export interface ToastItem {
  id: string
  tone?: ToastTone
  title: ReactNode
  description?: ReactNode
}

export interface ToastRegionProps {
  toasts: ToastItem[]
  onDismiss: (id: string) => void
  /** Délai de fermeture automatique en ms (Q7 : 5 s). `null` : pas de fermeture automatique. */
  duration?: number | null
  /** Nom accessible de la zone. */
  label?: string
}

/**
 * Zone des toasts, fixe en bas à droite à 32 px des bords (Q7). Toujours présente dans le DOM
 * pour que `aria-live` annonce les toasts ajoutés.
 */
export function ToastRegion({ toasts, onDismiss, duration, label = 'Notifications' }: ToastRegionProps) {
  return (
    <section className={styles.region} aria-label={label} aria-live="polite" aria-relevant="additions">
      {toasts.map(({ id, ...toast }) => (
        <Toast key={id} {...toast} duration={duration} onClose={() => onDismiss(id)} />
      ))}
    </section>
  )
}
