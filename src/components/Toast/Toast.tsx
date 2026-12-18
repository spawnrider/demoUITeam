import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import styles from './Toast.module.css'

/** Seul le ton succès est dessiné (9:698, 10:1322). */
export type ToastTone = 'success'

export interface ToastProps {
  tone?: ToastTone
  title: ReactNode
  description?: ReactNode
  /** Fermeture : bouton × et fin du délai. */
  onClose: () => void
  /** Délai de fermeture automatique en ms (Q7 : 5 s). `null` : pas de fermeture automatique. */
  duration?: number | null
  /** Nom accessible du bouton de fermeture. */
  closeLabel?: string
}

export const TOAST_DURATION = 5000

/**
 * Notification éphémère (9:698, 10:1322). À afficher dans `ToastRegion`, qui porte la zone
 * `aria-live`. Le délai est suspendu tant que le pointeur ou le focus est dans le toast.
 */
export function Toast({
  tone = 'success',
  title,
  description,
  onClose,
  duration = TOAST_DURATION,
  closeLabel = 'Dismiss notification',
}: ToastProps) {
  const [paused, setPaused] = useState(false)
  // Le délai ne redémarre pas si le parent recrée onClose à chaque rendu.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (duration === null || paused) return
    const timer = window.setTimeout(() => onCloseRef.current(), duration)
    return () => window.clearTimeout(timer)
  }, [duration, paused])

  return (
    <div
      className={`${styles.toast} ${styles[tone]}`}
      data-tone={tone}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      <span className={styles.badge}>
        <Icon name="check" size={16} />
      </span>
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      <button type="button" className={styles.close} aria-label={closeLabel} onClick={onClose}>
        <Icon name="x" size={16} />
      </button>
    </div>
  )
}
