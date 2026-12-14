import { useId } from 'react'
import { Card } from '../Card/Card.tsx'
import { CardHeader } from '../Card/CardHeader.tsx'
import { AnnouncementItem, type AnnouncementItemProps } from '../AnnouncementItem/AnnouncementItem.tsx'

export interface Announcement extends Omit<AnnouncementItemProps, 'className'> {
  /** Clé stable de l'annonce dans la liste. */
  id: string
}

export interface AnnouncementsCardProps {
  /** Annonces, de la plus récente à la plus ancienne (24:924, 24:927, 24:930). */
  announcements: Announcement[]
  /** Titre de la carte. */
  title?: string
  className?: string
}

/** Carte « Announcements » (24:921) : carte à plat, en-tête sans action, une ligne par annonce.
 * Q1 : hauteur naturelle et bordure basse complète, la ligne 24:898 du .fig la coupait. */
export function AnnouncementsCard({ announcements, title = 'Announcements', className }: AnnouncementsCardProps) {
  const titleId = useId()

  return (
    <Card variant="flush" aria-labelledby={titleId} className={className}>
      <CardHeader title={title} titleId={titleId} />
      {announcements.length > 0 && (
        <ul>
          {announcements.map(({ id, ...announcement }) => (
            <AnnouncementItem key={id} {...announcement} />
          ))}
        </ul>
      )}
    </Card>
  )
}
