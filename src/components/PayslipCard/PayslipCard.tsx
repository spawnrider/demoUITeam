import { useId, type MouseEventHandler } from 'react'
import { Button } from '../Button/Button.tsx'
import { Card } from '../Card/Card.tsx'
import { Divider } from '../Divider/Divider.tsx'
import { KeyValueRow } from '../KeyValueRow/KeyValueRow.tsx'
import { formatInr } from './formatPay.ts'
import styles from './PayslipCard.module.css'

export interface PayslipLine {
  label: string
  amount: number
}

export interface PayslipCardProps {
  /** Titre de la carte (« November 2026 »). */
  month: string
  /** Date de paiement déjà formatée (« 30 Nov 2026 »). */
  paidOn: string
  /** Colonne *Earnings* ; le total est calculé. */
  earnings: PayslipLine[]
  /** Colonne *Deductions* ; le total est calculé. */
  deductions: PayslipLine[]
  /** « Download PDF ». Sans gestionnaire, le bouton reste inerte (Q8, non maquetté). */
  onDownload?: MouseEventHandler<HTMLButtonElement>
  /** Format des montants ; roupie par défaut. */
  formatAmount?: (amount: number) => string
  className?: string
}

interface BreakdownProps {
  title: string
  lines: PayslipLine[]
  formatAmount: (amount: number) => string
}

/** Colonne 25:1083 : intitulé, lignes, trait, total, écart 10. */
function Breakdown({ title, lines, formatAmount }: BreakdownProps) {
  const titleId = useId()
  const total = lines.reduce((sum, line) => sum + line.amount, 0)

  return (
    <div className={styles.column} role="group" aria-labelledby={titleId}>
      <h3 id={titleId} className={styles.columnTitle}>
        {title}
      </h3>
      <dl className={styles.lines}>
        {lines.map((line) => (
          <KeyValueRow key={line.label} label={line.label} value={formatAmount(line.amount)} tone="primary" />
        ))}
      </dl>
      <Divider className={styles.divider} />
      <dl>
        <KeyValueRow
          label={<span className={styles.total}>Total</span>}
          value={<span className={styles.total}>{formatAmount(total)}</span>}
          tone="primary"
        />
      </dl>
    </div>
  )
}

/** Dernier bulletin (25:1072) : mois, date de paiement, PDF, puis *Earnings* et *Deductions* sur 2 colonnes. */
export function PayslipCard({
  month,
  paidOn,
  earnings,
  deductions,
  onDownload,
  formatAmount = formatInr,
  className,
}: PayslipCardProps) {
  const titleId = useId()

  return (
    <Card
      variant="spacious"
      aria-labelledby={titleId}
      className={className ? `${styles.card} ${className}` : styles.card}
    >
      <div className={styles.header}>
        <div className={styles.titles}>
          <h2 id={titleId} className={styles.month}>
            {month}
          </h2>
          <p className={styles.paidOn}>Paid on {paidOn}</p>
        </div>
        <Button iconStart="download" onClick={onDownload} title={onDownload ? undefined : 'Non maquetté'}>
          Download PDF
        </Button>
      </div>
      <div className={styles.breakdown}>
        <Breakdown title="Earnings" lines={earnings} formatAmount={formatAmount} />
        <Breakdown title="Deductions" lines={deductions} formatAmount={formatAmount} />
      </div>
    </Card>
  )
}
