import { useId } from 'react'
import { ApprovalSteps, type ApprovalStep } from '../ApprovalSteps/ApprovalSteps.tsx'
import { Card } from '../Card/Card.tsx'
import { Divider } from '../Divider/Divider.tsx'
import { InlineAlert } from '../InlineAlert/InlineAlert.tsx'
import { KeyValueRow } from '../KeyValueRow/KeyValueRow.tsx'
import styles from './RequestSummaryCard.module.css'

export interface RequestSummaryCardProps {
  /** « Casual leave ». */
  leaveType: string
  /** Durée déjà formatée (« 2 days »). */
  duration: string
  /** Solde actuel formaté (« 8 days »). */
  balanceNow: string
  /** Solde après la demande formaté (« 6 days », « −1 day »). */
  balanceAfter: string
  /** Solde après négatif : valeur en danger (9:540). */
  insufficient?: boolean
  /** Circuit d'approbation 5:168 ; absent : pas de section (erreur 9:526). */
  steps?: ApprovalStep[]
  /** Note de chevauchement 5:180 (alerte succès) ; absente : pas de note. */
  overlapNote?: string
  className?: string
}

/**
 * Résumé de la demande 5:152 (360 px) : type, durée, solde actuel, solde après, circuit d'approbation et
 * note de chevauchement. Erreur 9:526 : solde après en danger, sans circuit ni note (Q5).
 */
export function RequestSummaryCard({
  leaveType,
  duration,
  balanceNow,
  balanceAfter,
  insufficient = false,
  steps,
  overlapNote,
  className,
}: RequestSummaryCardProps) {
  const id = useId()
  const hasSteps = steps !== undefined && steps.length > 0

  return (
    <Card
      variant="spacious"
      className={className ? `${styles.card} ${className}` : styles.card}
      aria-labelledby={`${id}-title`}
    >
      <h2 id={`${id}-title`} className={styles.title}>
        Request summary
      </h2>
      <dl className={styles.rows}>
        <KeyValueRow label="Leave type" value={leaveType} />
        <KeyValueRow label="Duration" value={duration} />
        <KeyValueRow label="Balance now" value={balanceNow} />
      </dl>
      <Divider />
      <dl className={styles.rows}>
        <KeyValueRow label="Balance after" value={balanceAfter} tone={insufficient ? 'danger' : 'strong'} />
      </dl>
      {hasSteps && (
        <>
          <Divider />
          <h3 className={styles.subtitle}>
            Approval flow
          </h3>
          <ApprovalSteps steps={steps} label="Approval flow" />
        </>
      )}
      {overlapNote && <InlineAlert tone="success">{overlapNote}</InlineAlert>}
    </Card>
  )
}
