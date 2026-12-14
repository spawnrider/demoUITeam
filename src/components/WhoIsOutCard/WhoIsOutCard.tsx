import { useId, type MouseEventHandler } from 'react'
import { Card } from '../Card/Card.tsx'
import { CardHeader } from '../Card/CardHeader.tsx'
import { PersonItem, type PersonItemProps } from '../PersonItem/PersonItem.tsx'
import { TextLink } from '../TextLink/TextLink.tsx'

export interface WhoIsOutPerson extends Omit<PersonItemProps, 'className'> {
  /** Clé stable de la personne dans la liste. */
  id: string
}

export interface WhoIsOutCardProps {
  /** Personnes absentes cette semaine (24:903, 24:909, 24:915). */
  people: WhoIsOutPerson[]
  /** Lien « Team calendar » (24:902) ; sans gestionnaire, le lien n'est pas affiché. */
  onOpenCalendar?: MouseEventHandler<HTMLElement>
  /** Titre de la carte. */
  title?: string
  className?: string
}

/** Carte « Who is out this week » (24:899) : carte à plat, en-tête avec lien, une ligne par personne. */
export function WhoIsOutCard({
  people,
  onOpenCalendar,
  title = 'Who is out this week',
  className,
}: WhoIsOutCardProps) {
  const titleId = useId()

  return (
    <Card variant="flush" aria-labelledby={titleId} className={className}>
      <CardHeader
        title={title}
        titleId={titleId}
        action={onOpenCalendar && <TextLink onClick={onOpenCalendar}>Team calendar</TextLink>}
      />
      {people.length > 0 && (
        <ul>
          {people.map(({ id, ...person }) => (
            <PersonItem key={id} {...person} />
          ))}
        </ul>
      )}
    </Card>
  )
}
