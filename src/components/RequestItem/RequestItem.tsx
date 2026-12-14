import { StatusBadge } from '../StatusBadge/StatusBadge.tsx'
import type { LeaveStatus } from '../StatusBadge/statuses.ts'
import styles from './RequestItem.module.css'

export interface RequestItemProps {
  /** Type de congé demandé (« Casual leave »). */
  leaveType: string
  /** Dates (« 18–19 Dec »). */
  dateLabel: string
  /** Durée (« 2 days »). */
  durationLabel: string
  status: LeaveStatus
  /** Libellé du statut ; par défaut celui de la maquette. */
  statusLabel?: string
  className?: string
}

/** Ligne de demande (24:883, 24:890), élément de liste `<li>` à placer dans un `<ul>`. */
export function RequestItem({
  leaveType,
  dateLabel,
  durationLabel,
  status,
  statusLabel,
  className,
}: RequestItemProps) {
  return (
    <li className={className ? `${styles.item} ${className}` : styles.item}>
      <div className={styles.text}>
        <span className={styles.title}>{leaveType}</span>
        <span className={styles.meta}>
          {dateLabel} · {durationLabel}
        </span>
      </div>
      <StatusBadge status={status} label={statusLabel} />
    </li>
  )
}
