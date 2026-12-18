import type { ReactNode } from 'react'
import { Dot } from '../Dot/Dot.tsx'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import styles from './NotificationItem.module.css'

export type NotificationTone = 'success' | 'brand' | 'neutral' | 'danger'

export interface NotificationItemProps {
  /** Icône de la pastille (`check`, `wallet`, `calendar`, `file`, `x`). */
  icon: IconName
  /**
   * Couleur de la pastille : success (approved, 26:1307), brand (26:1315), neutral (cancelled, 26:1324),
   * danger (rejected, 26:1333). Non lue, la pastille passe sur bg/surface et garde la couleur d'icône.
   */
  tone: NotificationTone
  /** Titre (« Leave request submitted »). */
  title: string
  /** Texte (« Casual leave, 18–19 Dec, was sent to Rahul Mehta for approval. »). */
  body: ReactNode
  /** Date relative affichée (« 2 hours ago »). */
  time: string
  /** Date machine (ISO) de `<time>`. */
  dateTime?: string
  /** Non lue (26:1288) : fond brand/50 et point 8 brand/600. */
  unread?: boolean
  /** Libellé lu du point « non lu ». */
  unreadLabel?: string
  /** Rend la ligne activable (bouton), ex. marquer comme lue (Q9). */
  onSelect?: () => void
  className?: string
}

/** Notification du tiroir 26:1288 : pastille 36, titre 14 · 600, texte 13, date 12 ; `<li>` à placer dans un `<ul>`. */
export function NotificationItem({
  icon,
  tone,
  title,
  body,
  time,
  dateTime,
  unread = false,
  unreadLabel = 'Unread',
  onSelect,
  className,
}: NotificationItemProps) {
  const content = (
    <>
      <span className={styles.icon} aria-hidden="true">
        <Icon name={icon} size={16} />
      </span>
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        <span className={styles.body}>{body}</span>
        {dateTime ? (
          <time className={styles.time} dateTime={dateTime}>
            {time}
          </time>
        ) : (
          <span className={styles.time}>{time}</span>
        )}
      </span>
      {/* Ellipse 26:1296 : point 8 brand/600, en haut à droite. */}
      {unread && <Dot tone="brand" size={8} label={unreadLabel} />}
    </>
  )

  return (
    <li
      className={className ? `${styles.item} ${className}` : styles.item}
      data-tone={tone}
      data-unread={unread || undefined}
    >
      {onSelect ? (
        <button type="button" className={`${styles.row} ${styles.button}`} onClick={onSelect}>
          {content}
        </button>
      ) : (
        <div className={styles.row}>{content}</div>
      )}
    </li>
  )
}
