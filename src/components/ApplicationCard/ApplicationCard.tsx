import { StatusBadge } from '../StatusBadge/StatusBadge.tsx'
import type { LeaveStatus } from '../StatusBadge/statuses.ts'
import styles from './ApplicationCard.module.css'

export interface ApplicationCardProps {
  /** Type de congé demandé (« Casual leave »). */
  leaveType: string
  /** Dates (« 18–19 Dec 2026 »). */
  dateLabel: string
  /** Durée (« 2 days »). */
  durationLabel: string
  status: LeaveStatus
  /** Libellé du statut ; par défaut celui de la maquette. */
  statusLabel?: string
  className?: string
}

/** Carte de demande de l'écran mobile (Application 17:532), élément de liste `<li>` à placer dans un `<ul>`. */
export function ApplicationCard({
  leaveType,
  dateLabel,
  durationLabel,
  status,
  statusLabel,
  className,
}: ApplicationCardProps) {
  return (
    <li className={className ? `${styles.card} ${className}` : styles.card}>
      <div className={styles.top}>
        <span className={styles.title}>{leaveType}</span>
        <StatusBadge status={status} label={statusLabel} />
      </div>
      <span className={styles.meta}>
        {dateLabel} · {durationLabel}
      </span>
    </li>
  )
}
