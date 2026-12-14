import { statusLabels, type LeaveStatus } from './statuses.ts'
import styles from './StatusBadge.module.css'

export interface StatusBadgeProps {
  /** Variante du COMPONENT_SET Status badge (1:35). */
  status: LeaveStatus
  /** Libellé affiché ; par défaut celui de la maquette (« Pending »…). */
  label?: string
  className?: string
}

/** Pastille de statut : la couleur est toujours doublée du libellé (Style guide). */
export function StatusBadge({ status, label = statusLabels[status], className }: StatusBadgeProps) {
  return (
    <span
      className={className ? `${styles.badge} ${className}` : styles.badge}
      data-status={status}
    >
      <span className={styles.dot} aria-hidden="true" />
      {label}
    </span>
  )
}
