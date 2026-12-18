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

export type LeaveRequestFormLayout = 'desktop' | 'mobile'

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
  /** « Cancel » : retour à My Leave (Q5). Desktop seulement : l'écran mobile 17:583 n'a pas d'annulation. */
  onCancel?: () => void
  /**
   * desktop : carte « Leave details » 5:103 avec ses actions · mobile : champs seuls de 17:583 (dates écart 12,
   * case 18, alerte « 2 working days · 6 days left after this », dépôt compact sans libellé), sans titre, sans
   * séparateur ni boutons : l'écran place « Submit request » dans son `ActionBar`, relié par l'attribut `form`.
   */
  layout?: LeaveRequestFormLayout
  /** Identifiant du `<form>`, pour le bouton d'envoi placé hors du formulaire (mobile). */
  id?: string
  className?: string
}

/**
 * Formulaire de demande de congé 5:103 (desktop) ou 17:589 (mobile). Décompte des jours ouvrés hors week-ends et jours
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
  layout = 'desktop',
  id: formId,
  className,
}: LeaveRequestFormProps) {
  const id = useId()
  const mobile = layout === 'mobile'
  const summary = summarizeLeaveRequest(value, leaveTypes, holidays)
  const leaveLabel = summary.leaveType?.label ?? ''
  const workingDays = `${summary.days} working ${summary.days !== 0 && summary.days <= 1 ? 'day' : 'days'}`
  // Calculated days 17:614 : jours ouvrés et solde restant ; rien de plus pour un congé sans limite (Q5).
  const mobileDaysText =
    summary.balanceAfter === undefined ? workingDays : `${workingDays} · ${formatDays(summary.balanceAfter)} left after this`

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

  const fields = (
    <>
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
        size={mobile ? 18 : 16}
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
          {mobile ? mobileDaysText : `${workingDays}. Weekends and company holidays are excluded.`}
        </InlineAlert>
      )}

      <FormField label="Reason">
        <Textarea value={value.reason} onChange={(event) => update({ reason: event.target.value })} />
      </FormField>

      {!summary.insufficient &&
        (mobile ? (
          // Attachment 17:623 : zone compacte seule, son titre sert de nom.
          <FileDropzone
            label="Attach a file (optional)"
            compact
            accept={ATTACHMENT_ACCEPT}
            maxSize={ATTACHMENT_MAX_SIZE}
            onFiles={(files) => update({ attachment: files[0]?.name })}
          />
        ) : (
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
        ))}
    </>
  )

  // Content 17:589 : les champs sont des enfants directs du contenu de l'écran, sans carte ni titre.
  if (mobile) {
    return (
      <form
        id={formId}
        className={className ? `${styles.form} ${className}` : styles.form}
        data-layout="mobile"
        aria-label="Leave details"
        onSubmit={handleSubmit}
        noValidate
      >
        {fields}
      </form>
    )
  }

  return (
    <Card variant="spacious" className={className ? `${styles.card} ${className}` : styles.card} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={styles.title}>
        Leave details
      </h2>
      <form id={formId} className={styles.form} onSubmit={handleSubmit} noValidate>
        {fields}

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
