import { useId, type MouseEventHandler } from 'react'
import { BalanceItem, type BalanceItemProps } from '../BalanceItem/BalanceItem.tsx'
import { Card } from '../Card/Card.tsx'
import { CardHeader } from '../Card/CardHeader.tsx'
import { TextLink } from '../TextLink/TextLink.tsx'

export interface LeaveBalance extends Omit<BalanceItemProps, 'bar' | 'className'> {
  /** Clé stable du solde dans la liste. */
  id: string
}

export interface LeaveBalanceCardProps {
  /** Soldes par type de congé (24:861, 24:867, 24:873). */
  balances: LeaveBalance[]
  /** Lien « View all » (24:860) ; sans gestionnaire, le lien n'est pas affiché. */
  onViewAll?: MouseEventHandler<HTMLElement>
  /** Titre de la carte. */
  title?: string
  className?: string
}

/** Carte « Leave balance » (24:857) : un solde par type de congé.
 * Q3 tranchée : la barre représente les jours restants, comme le libellé (écart assumé avec la maquette). */
export function LeaveBalanceCard({
  balances,
  onViewAll,
  title = 'Leave balance',
  className,
}: LeaveBalanceCardProps) {
  const titleId = useId()

  return (
    <Card aria-labelledby={titleId} className={className}>
      <CardHeader
        title={title}
        titleId={titleId}
        action={onViewAll && <TextLink onClick={onViewAll}>View all</TextLink>}
      />
      {balances.length > 0 && (
        <ul>
          {balances.map(({ id, ...balance }) => (
            <li key={id}>
              <BalanceItem {...balance} bar="remaining" />
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
