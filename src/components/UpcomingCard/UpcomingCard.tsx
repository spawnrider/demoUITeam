import { useId, type ReactNode } from 'react'
import { Card } from '../Card/Card.tsx'
import { CardHeader } from '../Card/CardHeader.tsx'
import { EventItem, type EventItemProps } from '../EventItem/EventItem.tsx'
import { Skeleton } from '../Skeleton/Skeleton.tsx'
import styles from './UpcomingCard.module.css'

export interface UpcomingEvent extends Omit<EventItemProps, 'className'> {
  id: string
}

export interface UpcomingCardProps {
  /** Titre de la carte (« Upcoming » 4:177, « Holidays » 10:1067). */
  title?: string
  events: UpcomingEvent[]
  /** Pied de carte, en général un bouton secondaire pleine largeur (« Add holiday », 10:1067). */
  footer?: ReactNode
  /** Chargement (9:295) : lignes de squelettes à la place des événements. */
  loading?: boolean
  /** Nombre de lignes de squelettes (2 dans 9:295). */
  loadingRows?: number
  className?: string
}

/** Carte d'événements à venir (O6, 4:177) : en-tête puis liste d'EventItem à bordure haute. */
export function UpcomingCard({
  title = 'Upcoming',
  events,
  footer,
  loading = false,
  loadingRows = 2,
  className,
}: UpcomingCardProps) {
  const titleId = useId()

  return (
    <Card variant="flush" className={className} aria-labelledby={titleId} aria-busy={loading || undefined}>
      <CardHeader title={title} titleId={titleId} />
      {loading ? (
        // 9:295 : pavé 48 × 48, puis titre 130 × 12 et sous-titre 90 × 10 (écart 6).
        <ul className={styles.list} aria-hidden="true">
          {Array.from({ length: loadingRows }, (_, index) => (
            <li key={index} className={styles.skeletonItem}>
              <Skeleton width={48} height={48} />
              <span className={styles.skeletonText}>
                <Skeleton width={130} height={12} />
                <Skeleton width={90} height={10} />
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <ul className={styles.list}>
          {events.map(({ id, ...event }) => (
            <EventItem key={id} {...event} />
          ))}
        </ul>
      )}
      {footer && <div className={styles.footer}>{footer}</div>}
    </Card>
  )
}
