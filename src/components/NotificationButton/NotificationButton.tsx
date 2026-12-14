import type { MouseEventHandler } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import styles from './NotificationButton.module.css'

export interface NotificationButtonProps {
  /** Affiche le point de notification non lue (24:798). */
  hasUnread?: boolean
  onClick?: MouseEventHandler<HTMLButtonElement>
  /** Nom accessible du bouton. */
  label?: string
  /** Nom accessible quand `hasUnread` : le point seul n'est pas perçu par les lecteurs d'écran. */
  unreadLabel?: string
  className?: string
}

/** Cloche de la top bar (24:795). */
export function NotificationButton({
  hasUnread = false,
  onClick,
  label = 'Notifications',
  unreadLabel = 'Notifications, unread',
  className,
}: NotificationButtonProps) {
  return (
    <button
      type="button"
      className={className ? `${styles.button} ${className}` : styles.button}
      aria-label={hasUnread ? unreadLabel : label}
      data-unread={hasUnread}
      onClick={onClick}
    >
      <Icon name="bell" size={20} />
      {hasUnread && <span className={styles.dot} aria-hidden="true" />}
    </button>
  )
}
