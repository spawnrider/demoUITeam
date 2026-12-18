import styles from './Divider.module.css'

export interface DividerProps {
  /** Libellé centré entre deux traits (« or » 24:728). Sans libellé : simple trait (5:146). */
  label?: string
  className?: string
}

/** Séparateur horizontal fluide : trait 1 px border/default, avec libellé optionnel. */
export function Divider({ label, className }: DividerProps) {
  if (!label) {
    return <hr className={className ? `${styles.line} ${className}` : styles.line} />
  }

  return (
    <div className={className ? `${styles.labelled} ${className}` : styles.labelled}>
      <span className={styles.line} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
      <span className={styles.line} aria-hidden="true" />
    </div>
  )
}
