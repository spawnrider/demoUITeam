import { useId, type MouseEventHandler } from 'react'
import { Card } from '../Card/Card.tsx'
import { CardHeader } from '../Card/CardHeader.tsx'
import { RequestItem, type RequestItemProps } from '../RequestItem/RequestItem.tsx'
import { TextLink } from '../TextLink/TextLink.tsx'
import styles from './MyRequestsCard.module.css'

export interface LeaveRequest extends Omit<RequestItemProps, 'className'> {
  /** Clé stable de la demande dans la liste. */
  id: string
}

export interface MyRequestsCardProps {
  /** Dernières demandes, de la plus récente à la plus ancienne (24:883, 24:890). */
  requests: LeaveRequest[]
  /** Note de pied de carte (« Next step… » 24:897) ; sans valeur, pas de note. */
  nextStep?: string
  /** Lien « View all » (24:882) ; sans gestionnaire, le lien n'est pas affiché. */
  onViewAll?: MouseEventHandler<HTMLElement>
  /** Titre de la carte. */
  title?: string
  className?: string
}

/** Carte « My requests » (24:879) : une ligne par demande avec son statut, puis l'étape suivante. */
export function MyRequestsCard({
  requests,
  nextStep,
  onViewAll,
  title = 'My requests',
  className,
}: MyRequestsCardProps) {
  const titleId = useId()

  return (
    <Card aria-labelledby={titleId} className={className}>
      <CardHeader
        title={title}
        titleId={titleId}
        action={onViewAll && <TextLink onClick={onViewAll}>View all</TextLink>}
      />
      {requests.length > 0 && (
        <ul>
          {requests.map(({ id, ...request }) => (
            <RequestItem key={id} {...request} />
          ))}
        </ul>
      )}
      {nextStep && <p className={styles.nextStep}>{nextStep}</p>}
    </Card>
  )
}
