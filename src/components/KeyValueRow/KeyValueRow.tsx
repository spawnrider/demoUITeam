import type { ReactNode } from 'react'
import styles from './KeyValueRow.module.css'

export type KeyValueRowTone = 'default' | 'strong' | 'danger' | 'inverse' | 'primary'

export interface KeyValueRowProps {
  /** Libellé à gauche (« Leave type »). */
  label: ReactNode
  /** Valeur alignée à droite (« Casual leave »). */
  value: ReactNode
  /**
   * default : 5:154 (14 secondaire / 14 · 500 primaire) · strong : 5:164 (valeur 14 · 600 brand/600) ·
   * danger : 9:538 (valeur 14 · 600 status/rejected-fg) · inverse : 25:1116 (13 brand/50 / 13 · 500 blanc,
   * sur carte inverse) · primary : bulletin 25:1084 (libellé et valeur primaires, interligne 20).
   */
  tone?: KeyValueRowTone
  className?: string
}

/** Ligne clé-valeur : groupe `<dt>` / `<dd>`, à placer dans un `<dl>`. */
export function KeyValueRow({ label, value, tone = 'default', className }: KeyValueRowProps) {
  return (
    <div className={className ? `${styles.row} ${className}` : styles.row} data-tone={tone}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>{value}</dd>
    </div>
  )
}
