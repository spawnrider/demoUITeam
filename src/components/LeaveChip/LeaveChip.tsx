import styles from './LeaveChip.module.css'

/** Types affichés dans le calendrier d'équipe : 3 types de congé et les jours fériés. */
export type LeaveChipType = 'casual' | 'sick' | 'earned' | 'holiday'

export interface LeaveChipProps {
  type: LeaveChipType
  /** Personne absente (« Kavya M. ») ou nom du jour férié (« Christmas Day »). */
  label: string
  /** Demande en attente : contour pointillé de la couleur du type (10:502). */
  pending?: boolean
  /**
   * Complément lu par les lecteurs d'écran seulement, la couleur ne suffisant pas (« Sick leave »).
   * « pending » y est ajouté pour une demande en attente.
   */
  description?: string
  className?: string
}

/** Puce de calendrier (10:449) : fond type/*-bg, texte type/*-fg ; en attente 10:502, férié 10:539. */
export function LeaveChip({ type, label, pending = false, description, className }: LeaveChipProps) {
  const details = [description, pending && 'pending'].filter(Boolean).join(', ')

  return (
    <span
      className={className ? `${styles.chip} ${className}` : styles.chip}
      data-type={type}
      data-pending={pending || undefined}
    >
      {label}
      {details && <span className={styles.visuallyHidden}>{` (${details})`}</span>}
    </span>
  )
}
