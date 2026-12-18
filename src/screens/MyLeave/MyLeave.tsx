import { useId, useMemo, useState, type MouseEventHandler } from 'react'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { Card } from '../../components/Card/Card.tsx'
import { CardHeader } from '../../components/Card/CardHeader.tsx'
import { DataTable, type DataTableColumn } from '../../components/DataTable/DataTable.tsx'
import { EmptyState } from '../../components/EmptyState/EmptyState.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { Select, type SelectOption } from '../../components/Select/Select.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { employeeFooterItems, employeeNavItems } from '../../components/Sidebar/employeeNav.ts'
import { Skeleton } from '../../components/Skeleton/Skeleton.tsx'
import { StatCard } from '../../components/StatCard/StatCard.tsx'
import { StatusBadge } from '../../components/StatusBadge/StatusBadge.tsx'
import { leaveStatuses, statusLabels, type LeaveStatus } from '../../components/StatusBadge/statuses.ts'
import { ToastRegion, type ToastItem } from '../../components/Toast/ToastRegion.tsx'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import { UpcomingCard, type UpcomingEvent } from '../../components/UpcomingCard/UpcomingCard.tsx'
import type { DashboardUser } from '../EmployeeDashboard/EmployeeDashboard.tsx'
import styles from './MyLeave.module.css'

/** Solde d'un type de congé : quota (4:63, avec barre) ou sans limite (4:87, sans barre). */
export type LeaveBalanceSummary =
  | { id: string; label: string; kind: 'quota'; used: number; total: number }
  | { id: string; label: string; kind: 'unlimited'; taken: number }

/** Ligne du tableau « My applications » (4:111). */
export interface LeaveApplication {
  id: string
  leaveType: string
  /** Période déjà formatée (« 18–19 Dec 2026 »). */
  dates: string
  days: number
  /** Date de la demande déjà formatée (« 10 Dec 2026 »). */
  appliedOn: string
  status: LeaveStatus
}

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface MyLeaveData {
  user: DashboardUser
  hasUnreadNotifications: boolean
  /** Notifications ouvertes depuis la cloche (26:1112, Q2) ; le point non lu en découle alors. */
  notifications?: NotificationData[]
  balances: LeaveBalanceSummary[]
  applications: LeaveApplication[]
  upcoming: UpcomingEvent[]
}

export type StatusFilter = LeaveStatus | 'all'

export interface MyLeaveProps {
  data: MyLeaveData
  /** Chargement (9:295) : squelettes des soldes, du filtre, du tableau et des événements. */
  loading?: boolean
  /** Toasts affichés en bas à droite (9:541 : « Leave request submitted »). */
  toasts?: ToastItem[]
  onDismissToast?: (id: string) => void
  /** Délai de fermeture automatique des toasts (Q7 : 5 s) ; `null` pour les garder affichés. */
  toastDuration?: number | null
  /** Filtre de statut initial (« All statuses »). */
  defaultStatusFilter?: StatusFilter
  /** Boutons « Apply for leave » de l'en-tête (4:58) et de l'état vide (9:266). */
  onApplyForLeave?: MouseEventHandler<HTMLButtonElement>
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  /** Ouvre le tiroir des notifications au premier rendu (26:1112). */
  defaultNotificationsOpen?: boolean
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

const statusOptions: SelectOption[] = [
  { value: 'all', label: 'All statuses' },
  ...leaveStatuses.map((status) => ({ value: status, label: statusLabels[status] })),
]

// Largeurs des cellules 4:103 à 4:110 (202, 182, 72 et 142 px padding compris sur un tableau de
// 750 à 1440 px), en proportions ; blocs de chargement 9:382 à 9:386.
const columns: DataTableColumn<LeaveApplication>[] = [
  { key: 'leaveType', header: 'Leave type', width: '26.93%', emphasis: 'primary', skeleton: { width: 110 } },
  { key: 'dates', header: 'Dates', width: '24.27%', skeleton: { width: 120 } },
  { key: 'days', header: 'Days', width: '9.6%', skeleton: { width: 30 } },
  { key: 'appliedOn', header: 'Applied on', width: '18.93%', skeleton: { width: 90 } },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <StatusBadge status={row.status} />,
    skeleton: { width: 70, height: 22 },
  },
]

function BalanceCard({ balance, loading }: { balance: LeaveBalanceSummary; loading: boolean }) {
  if (balance.kind === 'unlimited') {
    return (
      <StatCard
        label={balance.label}
        value={balance.taken}
        unit="days taken"
        caption="No yearly limit"
        loading={loading}
      />
    )
  }

  const usedText = `${balance.used} of ${balance.total} days used`
  return (
    <StatCard
      label={balance.label}
      value={balance.total - balance.used}
      unit="days left"
      progress={{ value: balance.used, max: balance.total, valueText: usedText }}
      caption={usedText}
      loading={loading}
    />
  )
}

/**
 * Écran Employee / My Leave (4:2) : soldes, « My applications » filtrable par statut et
 * « Upcoming ». États : vide (9:174), chargement (9:295) et toast de succès (9:541).
 */
export function MyLeave({
  data,
  loading = false,
  toasts = [],
  onDismissToast = () => {},
  toastDuration,
  defaultStatusFilter = 'all',
  onApplyForLeave,
  onSearch,
  onOpenNotifications,
  defaultNotificationsOpen,
  onUserClick,
}: MyLeaveProps) {
  const { user } = data
  const applicationsTitleId = useId()
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(defaultStatusFilter)

  // Filtre côté client sur les données mockées (Q8).
  const rows = useMemo(
    () =>
      statusFilter === 'all'
        ? data.applications
        : data.applications.filter((application) => application.status === statusFilter),
    [data.applications, statusFilter],
  )
  const isEmpty = !loading && data.applications.length === 0

  // En-tête de « My applications » : filtre sm (4:97), squelette 100 × 30 (9:295), rien à vide (9:174).
  let filter = null
  if (loading) {
    filter = <Skeleton width={100} height={30} />
  } else if (!isEmpty) {
    filter = (
      <Select
        size="sm"
        aria-label="Filter by status"
        options={statusOptions}
        value={statusFilter}
        onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
      />
    )
  }

  return (
    <AppShell
      leading="auto"
      sidebar={
        <Sidebar
          items={employeeNavItems}
          footerItems={employeeFooterItems}
          active="my-leave"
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
          defaultNotificationsOpen={defaultNotificationsOpen}
        />
      }
    >
      <PageHeader
        title="My leave"
        subtitle="Track your balance and the status of your applications"
        actions={
          <Button iconStart="plus" onClick={onApplyForLeave}>
            Apply for leave
          </Button>
        }
      />

      {/* Balances 4:62 : 4 colonnes égales, écart 16, hauteurs étirées. */}
      <div className={styles.balances}>
        {data.balances.map((balance) => (
          <BalanceCard key={balance.id} balance={balance} loading={loading} />
        ))}
      </div>

      {/* Lower 4:93 : « My applications » fluide, « Upcoming » 360, écart 24. */}
      <div className={styles.lower}>
        <Card variant="flush" aria-labelledby={applicationsTitleId} aria-busy={loading || undefined}>
          <CardHeader title="My applications" titleId={applicationsTitleId} action={filter} />
          <DataTable
            caption="My applications"
            columns={columns}
            rows={rows}
            getRowId={(row) => row.id}
            density="comfortable"
            loading={loading}
            empty={
              isEmpty && (
                <EmptyState
                  icon="calendar-empty"
                  title="No applications yet"
                  description="When you apply for leave, your requests and their status will appear here."
                  action={
                    <Button iconStart="plus" onClick={onApplyForLeave}>
                      Apply for leave
                    </Button>
                  }
                />
              )
            }
          />
        </Card>
        <UpcomingCard events={data.upcoming} loading={loading} />
      </div>

      <ToastRegion toasts={toasts} onDismiss={onDismissToast} duration={toastDuration} />
    </AppShell>
  )
}
