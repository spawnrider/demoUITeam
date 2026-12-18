import { Icon } from '../Icon/Icon.tsx'
import styles from './ApprovalSteps.module.css'

export interface ApprovalStep {
  label: string
  done: boolean
}

export interface ApprovalStepsProps {
  steps: ApprovalStep[]
  /** Nom accessible de la liste (ex. « Approval flow »). */
  label?: string
  /** État lu pour une étape faite. */
  doneLabel?: string
  /** État lu pour une étape à venir. */
  pendingLabel?: string
  className?: string
}

/**
 * Circuit d'approbation 5:169 → 5:177 : liste ordonnée, écart 16 ; pastille 20 (faite : brand/600 + coche
 * blanche ; à venir : contour border/strong) et texte 13, écart 10.
 */
export function ApprovalSteps({
  steps,
  label,
  doneLabel = 'Done',
  pendingLabel = 'Pending',
  className,
}: ApprovalStepsProps) {
  return (
    <ol className={className ? `${styles.steps} ${className}` : styles.steps} aria-label={label}>
      {steps.map((step) => (
        <li key={step.label} className={styles.step} data-done={step.done || undefined}>
          {step.done ? (
            <span className={styles.marker}>
              <Icon name="check" size={12} title={doneLabel} />
            </span>
          ) : (
            <span className={styles.marker} role="img" aria-label={pendingLabel} />
          )}
          <span className={styles.label}>{step.label}</span>
        </li>
      ))}
    </ol>
  )
}
