import { useId, useState, type MouseEventHandler } from 'react'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { Card } from '../../components/Card/Card.tsx'
import { CardHeader } from '../../components/Card/CardHeader.tsx'
import { DataTable, type DataTableColumn } from '../../components/DataTable/DataTable.tsx'
import { IconButton } from '../../components/IconButton/IconButton.tsx'
import { NetPayCard } from '../../components/NetPayCard/NetPayCard.tsx'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { PayslipCard, type PayslipLine } from '../../components/PayslipCard/PayslipCard.tsx'
import {
  formatInr,
  formatPayDate,
  formatPeriod,
  formatPeriodMonth,
} from '../../components/PayslipCard/formatPay.ts'
import { Select } from '../../components/Select/Select.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { employeeFooterItems, employeeNavItems } from '../../components/Sidebar/employeeNav.ts'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import type { DashboardUser } from '../EmployeeDashboard/EmployeeDashboard.tsx'
import styles from './Payslips.module.css'

/** Bulletin détaillé (dernier mois). `period` au format `AAAA-MM`, `paidOn` en date ISO. */
export interface Payslip {
  id: string
  period: string
  paidOn: string
  earnings: PayslipLine[]
  deductions: PayslipLine[]
}

/** Ligne d'historique : le net est calculé (brut − retenues). */
export interface PayslipSummary {
  id: string
  period: string
  gross: number
  deductions: number
  paidOn: string
}

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface PayslipsData {
  user: DashboardUser
  hasUnreadNotifications: boolean
  /** Notifications ouvertes depuis la cloche (26:1112, Q2) ; le point non lu en découle alors. */
  notifications?: NotificationData[]
  latest: Payslip
  yearToDateEarned: number
  taxDeductedSoFar: number
  /** Compte bancaire déjà masqué (« HDFC ····4417 »). */
  bankAccount: string
  history: PayslipSummary[]
}

export interface PayslipsProps {
  data: PayslipsData
  /** Boutons de téléchargement : inertes sans gestionnaire (Q8, non maquettés). */
  onDownloadAll?: MouseEventHandler<HTMLButtonElement>
  onDownloadPayslip?: (id: string) => void
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

const NOT_DESIGNED = 'Non maquetté'

const yearOf = (period: string) => period.slice(0, 4)

/** Écran Employee / Payslips (25:989) : en-tête, dernier bulletin et net à payer, puis historique. */
export function Payslips({
  data,
  onDownloadAll,
  onDownloadPayslip,
  onSearch,
  onOpenNotifications,
  onUserClick,
}: PayslipsProps) {
  const { user, latest } = data
  const historyTitleId = useId()

  // Filtre d'année appliqué côté client (Q8), sur les années présentes dans les données.
  const years = [...new Set([latest, ...data.history].map((slip) => yearOf(slip.period)))]
  const [year, setYear] = useState(years[0])
  const history = data.history.filter((slip) => yearOf(slip.period) === year)

  const sum = (lines: PayslipLine[]) => lines.reduce((total, line) => total + line.amount, 0)
  const netPay = sum(latest.earnings) - sum(latest.deductions)

  // Largeurs des colonnes de l'historique 25:1125 : cellules Figma (160, puis 130) élargies de
  // l'espace que la ligne répartit entre elles à 1440 px (justify-between), soit 251 et 201 px
  // sur un tableau de 1134, en proportions pour tenir dans la carte dès 1280 px.
  const columns: DataTableColumn<PayslipSummary>[] = [
    { key: 'month', header: 'Month', width: '22.13%', emphasis: 'primary', render: (slip) => formatPeriod(slip.period) },
    { key: 'gross', header: 'Gross', width: '17.72%', render: (slip) => formatInr(slip.gross) },
    { key: 'deductions', header: 'Deductions', width: '17.72%', render: (slip) => formatInr(slip.deductions) },
    {
      key: 'net',
      header: 'Net pay',
      width: '17.72%',
      emphasis: 'primary',
      render: (slip) => formatInr(slip.gross - slip.deductions),
    },
    { key: 'paidOn', header: 'Paid on', width: '17.72%', render: (slip) => formatPayDate(slip.paidOn) },
    {
      key: 'download',
      header: 'Download',
      align: 'end',
      render: (slip) => (
        <IconButton
          icon="download"
          label={`Download ${formatPeriod(slip.period)} payslip`}
          title={onDownloadPayslip ? undefined : NOT_DESIGNED}
          onClick={onDownloadPayslip ? () => onDownloadPayslip(slip.id) : undefined}
        />
      ),
    },
  ]

  return (
    <AppShell
      sidebar={
        <Sidebar
          items={employeeNavItems}
          footerItems={employeeFooterItems}
          active="payslips"
          user={{ name: user.name, role: user.jobTitle, initials: user.initials }}
          onUserClick={onUserClick}
        />
      }
      topbar={
        <TopBar
          role={user.role}
          user={{ name: user.name, initials: user.initials }}
          hasUnread={data.hasUnreadNotifications}
          notifications={data.notifications}
          onSearch={onSearch}
          onOpenNotifications={onOpenNotifications}
        />
      }
    >
      <PageHeader
        title="Payslips"
        subtitle="Your salary slips, available as PDF"
        actions={
          <>
            <Select
              size="lg"
              aria-label="Year"
              value={year}
              onChange={(event) => setYear(event.target.value)}
              options={years.map((value) => ({ value, label: value }))}
            />
            <Button
              variant="secondary"
              iconStart="download"
              onClick={onDownloadAll}
              title={onDownloadAll ? undefined : NOT_DESIGNED}
            >
              Download all
            </Button>
          </>
        }
      />

      {/* Ligne 25:1071 : dernier bulletin fluide, net à payer de 340, écart 24, hauteurs étirées. */}
      <div className={styles.latest}>
        <PayslipCard
          month={formatPeriod(latest.period)}
          paidOn={formatPayDate(latest.paidOn)}
          earnings={latest.earnings}
          deductions={latest.deductions}
          onDownload={onDownloadPayslip ? () => onDownloadPayslip(latest.id) : undefined}
        />
        <NetPayCard
          label={`Net pay, ${formatPeriodMonth(latest.period)}`}
          amount={formatInr(netPay)}
          rows={[
            { label: 'Year to date earned', value: formatInr(data.yearToDateEarned) },
            { label: 'Tax deducted so far', value: formatInr(data.taxDeductedSoFar) },
            { label: 'Bank account', value: data.bankAccount },
          ]}
        />
      </div>

      {/* Historique 25:1125 : carte à plat, en-tête padding 14/20. */}
      <Card variant="flush" aria-labelledby={historyTitleId} className={styles.history}>
        <CardHeader title="History" titleId={historyTitleId} className={styles.historyHeader} />
        <DataTable
          caption={`Payslip history ${year}`}
          columns={columns}
          rows={history}
          getRowId={(slip) => slip.id}
        />
      </Card>
    </AppShell>
  )
}
