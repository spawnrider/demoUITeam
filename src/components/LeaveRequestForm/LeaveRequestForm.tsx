import { useId, type FormEvent } from 'react'
import { Button } from '../Button/Button.tsx'
import { Card } from '../Card/Card.tsx'
import { Checkbox } from '../Checkbox/Checkbox.tsx'
import { DateInput } from '../DateInput/DateInput.tsx'
import { Divider } from '../Divider/Divider.tsx'
import { FileDropzone } from '../FileDropzone/FileDropzone.tsx'
import { FormField } from '../FormField/FormField.tsx'
import { InlineAlert } from '../InlineAlert/InlineAlert.tsx'
import { Select } from '../Select/Select.tsx'
import { Textarea } from '../Textarea/Textarea.tsx'
import {
  formatDays,
  summarizeLeaveRequest,
  type LeaveRequestDraft,
  type LeaveTypeOption,
} from './leaveDays.ts'
import styles from './LeaveRequestForm.module.css'

/** Pièce jointe acceptée (5:139) : PDF ou image, 5 Mo au plus. */
const ATTACHMENT_ACCEPT = 'application/pdf,image/*'
const ATTACHMENT_MAX_SIZE = 5 * 1024 * 1024

export interface LeaveRequestFormProps {
  /** Saisie courante (formulaire contrôlé : le résumé de l'écran en dépend). */
  value: LeaveRequestDraft
  onChange: (value: LeaveRequestDraft) => void
  /** Types de congé et soldes ; `remaining` absent = pas de limite (Unpaid leave, Q5). */
  leaveTypes: LeaveTypeOption[]
  /** Jours fériés ISO exclus du décompte, comme les week-ends (Q5). */
  holidays?: string[]
  /** « Submit request » : n'est appelé que si la demande est valide et le solde suffisant. */
  onSubmit: (value: LeaveRequestDraft) => void
  /** « Cancel » : retour à My Leave (Q5). */
  onCancel: () => void
  className?: string
}

/**
 * Formulaire de demande de congé 5:103 (desktop). Décompte des jours ouvrés hors week-ends et jours
 * fériés, demi-journée sur un seul jour, erreur de solde 9:483 : date de fin en erreur, alerte danger à
 * la place de l'info, pas de pièce jointe et envoi désactivé (Q5).
 */
export function LeaveRequestForm({
  value,
  onChange,
  leaveTypes,
  holidays = [],
  onSubmit,
  onCancel,
  className,
}: LeaveRequestFormProps) {
  const id = useId()
  const summary = summarizeLeaveRequest(value, leaveTypes, holidays)
  const leaveLabel = summary.leaveType?.label ?? ''

  function update(patch: Partial<LeaveRequestDraft>) {
    const next = { ...value, ...patch }
    // La demi-journée ne vaut que pour un seul jour : changer de période la retire.
    if (next.startDate !== next.endDate) next.halfDay = false
    onChange(next)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (summary.canSubmit) onSubmit(value)
  }

  return (
    <Card variant="spacious" className={className ? `${styles.card} ${className}` : styles.card} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={styles.title}>
        Leave details
      </h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <FormField label="Leave type">
          <Select
            options={leaveTypes.map((type) => ({ value: type.id, label: type.label }))}
            value={value.leaveType}
            onChange={(event) => update({ leaveType: event.target.value })}
          />
        </FormField>

        <div className={styles.dates}>
          <FormField label="Start date">
            <DateInput
              value={value.startDate}
              required
              onChange={(event) => update({ startDate: event.target.value })}
            />
          </FormField>
          <FormField label="End date">
            <DateInput
              value={value.endDate}
              min={value.startDate || undefined}
              required
              invalid={summary.insufficient || (Boolean(value.endDate) && !summary.validRange)}
              aria-describedby={summary.insufficient ? `${id}-alert` : undefined}
              onChange={(event) => update({ endDate: event.target.value })}
            />
          </FormField>
        </div>

        {/* Cocher « Half day » ramène la fin sur le début : la demi-journée ne porte que sur un jour (Q5). */}
        <Checkbox
          label="Half day"
          size={16}
          checked={value.halfDay}
          onChange={(event) =>
            onChange({ ...value, halfDay: event.target.checked, endDate: event.target.checked ? value.startDate : value.endDate })
          }
        />

        {summary.insufficient ? (
          <InlineAlert id={`${id}-alert`} tone="danger" title={`Not enough ${leaveLabel}`}>
            You requested {formatDays(summary.days)}, but only {formatDays(summary.leaveType?.remaining ?? 0)} are
            left. Shorten the dates or choose another leave type.
          </InlineAlert>
        ) : (
          <InlineAlert tone="info" size="md">
            {summary.days} working {summary.days !== 0 && summary.days <= 1 ? 'day' : 'days'}. Weekends and company
            holidays are excluded.
          </InlineAlert>
        )}

        <FormField label="Reason">
          <Textarea value={value.reason} onChange={(event) => update({ reason: event.target.value })} />
        </FormField>

        {!summary.insufficient && (
          <div className={styles.attachment} role="group" aria-labelledby={`${id}-attachment`}>
            <span id={`${id}-attachment`} className={styles.groupLabel}>
              Attachment
            </span>
            <FileDropzone
              label="Attach a file (optional)"
              hint="PDF or image up to 5 MB. Required for sick leave longer than 2 days."
              accept={ATTACHMENT_ACCEPT}
              maxSize={ATTACHMENT_MAX_SIZE}
              onFiles={(files) => update({ attachment: files[0]?.name })}
            />
          </div>
        )}

        <Divider />

        <div className={styles.actions}>
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={!summary.canSubmit}>
            Submit request
          </Button>
        </div>
      </form>
    </Card>
  )
}
