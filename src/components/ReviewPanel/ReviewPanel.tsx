import { useId, useState } from 'react'
import { Button } from '../Button/Button.tsx'
import { Card } from '../Card/Card.tsx'
import { FormField } from '../FormField/FormField.tsx'
import { IconButton } from '../IconButton/IconButton.tsx'
import { InlineAlert } from '../InlineAlert/InlineAlert.tsx'
import { KeyValueRow } from '../KeyValueRow/KeyValueRow.tsx'
import { PersonCell } from '../PersonCell/PersonCell.tsx'
import { Textarea } from '../Textarea/Textarea.tsx'
import styles from './ReviewPanel.module.css'

/** Demande à revoir, valeurs déjà formatées pour l'affichage. */
export interface ReviewPanelRequest {
  employee: {
    name: string
    initials: string
    /** Ligne secondaire (« Design · Reports to Rahul Mehta »). */
    details: string
  }
  /** « Casual leave ». */
  leaveType: string
  /** « 28–29 Dec 2026 ». */
  dates: string
  /** « 2 days ». */
  duration: string
  /** « 10 Dec 2026 ». */
  appliedOn: string
  /** Solde avant → après (« 8 days → 6 days »). */
  balance: string
  /** Motif saisi par l'employé. */
  reason: string
  /** Alerte de chevauchement 6:572 ; absente : pas d'alerte. */
  overlapNote?: string
}

export interface ReviewPanelProps {
  request: ReviewPanelRequest
  /**
   * Approuve la demande. Sans `onApprove` ni `onReject`, le panneau est en lecture seule : ni
   * commentaire ni actions (demande déjà traitée, état non dessiné).
   */
  onApprove?: (comment: string) => void
  /** Refuse la demande : appelé seulement avec un commentaire non vide (Q6). */
  onReject?: (comment: string) => void
  /** Bouton de fermeture × de l'en-tête ; absent sans gestionnaire. */
  onClose?: () => void
  className?: string
}

const REJECT_ERROR = 'Add a comment to reject this request.'

/**
 * Panneau de revue d'une demande de congé (6:543, 400 px) : en-tête et fermeture, employé, 5 lignes
 * clé-valeur, motif, alerte de chevauchement, commentaire et actions Reject / Approve. Le refus exige
 * un commentaire : le champ passe en erreur s'il est vide (Q6). Pour repartir d'un commentaire vide
 * à chaque demande, donner au panneau une `key` liée à la demande.
 */
export function ReviewPanel({ request, onApprove, onReject, onClose, className }: ReviewPanelProps) {
  const id = useId()
  const commentId = `${id}-comment`
  const [comment, setComment] = useState('')
  const [error, setError] = useState<string>()
  const actionable = Boolean(onApprove || onReject)

  const reject = () => {
    const trimmed = comment.trim()
    if (!trimmed) {
      setError(REJECT_ERROR)
      document.getElementById(commentId)?.focus()
      return
    }
    onReject?.(trimmed)
  }

  return (
    <Card
      variant="spacious"
      aria-labelledby={`${id}-title`}
      className={className ? `${styles.panel} ${className}` : styles.panel}
    >
      <div className={styles.header}>
        <h2 id={`${id}-title`} className={styles.title}>
          Review request
        </h2>
        {onClose && (
          <IconButton variant="ghost" icon="x" label="Close review" className={styles.close} onClick={onClose} />
        )}
      </div>

      <PersonCell
        size="lg"
        name={request.employee.name}
        initials={request.employee.initials}
        secondary={request.employee.details}
      />

      <dl className={styles.rows}>
        <KeyValueRow label="Leave type" value={request.leaveType} />
        <KeyValueRow label="Dates" value={request.dates} />
        <KeyValueRow label="Duration" value={request.duration} />
        <KeyValueRow label="Applied on" value={request.appliedOn} />
        <KeyValueRow label="Balance" value={request.balance} />
      </dl>

      <dl className={styles.reason}>
        <dt className={styles.reasonLabel}>Reason</dt>
        <dd className={styles.reasonText}>{request.reason}</dd>
      </dl>

      {request.overlapNote && <InlineAlert tone="warning">{request.overlapNote}</InlineAlert>}

      {actionable && (
        <>
          <FormField label="Comment" htmlFor={commentId} error={error}>
            <Textarea
              size="sm"
              placeholder="Add a comment (required to reject)"
              value={comment}
              onChange={(event) => {
                setComment(event.target.value)
                if (error && event.target.value.trim()) setError(undefined)
              }}
            />
          </FormField>

          <div className={styles.actions}>
            {onReject && (
              <Button variant="danger" iconStart="x" fullWidth className={styles.action} onClick={reject}>
                Reject
              </Button>
            )}
            {onApprove && (
              <Button
                iconStart="check"
                fullWidth
                className={styles.action}
                onClick={() => onApprove(comment.trim())}
              >
                Approve
              </Button>
            )}
          </div>
        </>
      )}
    </Card>
  )
}
