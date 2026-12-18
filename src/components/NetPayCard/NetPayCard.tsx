import { useId } from 'react'
import { Card } from '../Card/Card.tsx'
import { KeyValueRow } from '../KeyValueRow/KeyValueRow.tsx'
import styles from './NetPayCard.module.css'

export interface NetPayRow {
  label: string
  value: string
}

export interface NetPayCardProps {
  /** Intitulé (« Net pay, November »). */
  label: string
  /** Montant déjà formaté (« ₹62,400 »). */
  amount: string
  /** Lignes du bas (« Year to date earned », « Bank account »…). */
  rows: NetPayRow[]
  className?: string
}

/** Carte inverse « Net pay » (25:1112) : intitulé, montant, puis lignes clé-valeur poussées en bas. */
export function NetPayCard({ label, amount, rows, className }: NetPayCardProps) {
  const labelId = useId()

  return (
    <Card
      variant="spacious"
      tone="inverse"
      aria-labelledby={labelId}
      className={className ? `${styles.card} ${className}` : styles.card}
    >
      <h2 id={labelId} className={styles.label}>
        {label}
      </h2>
      <p className={styles.amount}>{amount}</p>
      <dl className={styles.rows}>
        {rows.map((row) => (
          <KeyValueRow key={row.label} label={row.label} value={row.value} tone="inverse" />
        ))}
      </dl>
    </Card>
  )
}
