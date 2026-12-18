import { useMemo, useState, type MouseEventHandler } from 'react'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { Card } from '../../components/Card/Card.tsx'
import { DataTable, type DataTableColumn } from '../../components/DataTable/DataTable.tsx'
import { EmptyState } from '../../components/EmptyState/EmptyState.tsx'
import { FiltersBar } from '../../components/FiltersBar/FiltersBar.tsx'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { PersonCell } from '../../components/PersonCell/PersonCell.tsx'
import { ReviewPanel, type ReviewPanelRequest } from '../../components/ReviewPanel/ReviewPanel.tsx'
import { Select, type SelectOption } from '../../components/Select/Select.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { hrFooterItems, hrNavItems } from '../../components/Sidebar/hrNav.ts'
import { StatusBadge } from '../../components/StatusBadge/StatusBadge.tsx'
import { leaveStatuses, statusLabels, type LeaveStatus } from '../../components/StatusBadge/statuses.ts'
import { ToastRegion, type ToastItem } from '../../components/Toast/ToastRegion.tsx'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import { formatDate, formatDays, formatFullPeriod, formatShortPeriod } from './leaveRequestFormat.ts'
import styles from './AllLeaveRequests.module.css'

export type HrLeaveType = 'casual' | 'sick' | 'earned'

/** Utilisateur RH connecté (sidebar 0:493, top bar 6:384). */
export interface HrUser {
  name: string
  initials: string
  /** Intitulé de poste du profil de la sidebar (« HR manager »). */
  jobTitle: string
  /** Libellé de la pastille de rôle de la top bar (« HR admin »). */
  role: string
}

export interface Department {
  id: string
  name: string
}

/** Demande de congé d'un employé, dates ISO (`AAAA-MM-JJ`), bornes comprises. */
export interface HrLeaveRequest {
  id: string
  employee: {
    name: string
    initials: string
    departmentId: string
    /** Responsable hiérarchique (« Reports to Rahul Mehta »). */
    manager: string
  }
  type: HrLeaveType
  start: string
  end: string
  /** Jours ouvrés décomptés. */
  days: number
  appliedOn: string
  /** Solde du type de congé avant la demande, en jours. */
  balanceBefore: number
  reason: string
  /** Chevauchement avec l'équipe (6:572) ; absent : pas d'alerte. */
  overlapNote?: string
  status: LeaveStatus
}

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface AllLeaveRequestsData {
  user: HrUser
  hasUnreadNotifications: boolean
  /** Notifications ouvertes depuis la cloche (Q2) ; le point non lu en découle alors. */
  notifications?: NotificationData[]
  departments: Department[]
  requests: HrLeaveRequest[]
}

export type StatusFilter = LeaveStatus | 'all'

export interface AllLeaveRequestsFilters {
  status: StatusFilter
  /** Identifiant de département, ou `all`. */
  department: string
  leaveType: HrLeaveType | 'all'
  /** Mois `AAAA-MM` qui recoupe la demande, ou `all`. */
  month: string
}

export interface AllLeaveRequestsProps {
  data: AllLeaveRequestsData
  /** Demande ouverte dans le panneau au premier rendu ; par défaut la première. `null` : aucune. */
  defaultSelectedId?: string | null
  /** Filtres initiaux ; par défaut tout est affiché. */
  defaultFilters?: Partial<AllLeaveRequestsFilters>
  /** Notifiés après le changement de statut ; le commentaire est obligatoire pour refuser (Q6). */
  onApprove?: (request: HrLeaveRequest, comment: string) => void
  onReject?: (request: HrLeaveRequest, comment: string) => void
  /** Délai de fermeture automatique des toasts (Q7 : 5 s) ; `null` pour les garder affichés. */
  toastDuration?: number | null
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

const ALL = 'all'

const leaveTypeLabels: Record<HrLeaveType, string> = { casual: 'Casual', sick: 'Sick', earned: 'Earned' }

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const formatMonth = (month: string) => `${monthNames[Number(month.slice(5)) - 1]} ${month.slice(0, 4)}`

/** Mois `AAAA-MM` couverts par une demande. */
function monthsOf(request: HrLeaveRequest): string[] {
  const months: string[] = []
  let [year, month] = request.start.slice(0, 7).split('-').map(Number)
  const last = request.end.slice(0, 7)
  for (;;) {
    const current = `${year}-${String(month).padStart(2, '0')}`
    months.push(current)
    if (current >= last) return months
    month += 1
    if (month > 12) {
      month = 1
      year += 1
    }
  }
}

// Filtres 6:407 à 6:419 : le libellé de chaque liste vaut son option « tout » (Q8). Le statut
// garde son préfixe (« Status: Pending ») pour rester lisible une fois choisi.
const statusOptions: SelectOption[] = [
  { value: ALL, label: 'Status: All' },
  ...leaveStatuses.map((status) => ({ value: status, label: `Status: ${statusLabels[status]}` })),
]

const leaveTypeOptions: SelectOption[] = [
  { value: ALL, label: 'Leave type' },
  ...(Object.keys(leaveTypeLabels) as HrLeaveType[]).map((type) => ({ value: type, label: leaveTypeLabels[type] })),
]

/** Valeurs affichées par le panneau 6:543. */
function toReviewRequest(request: HrLeaveRequest, departmentName: string): ReviewPanelRequest {
  return {
    employee: {
      name: request.employee.name,
      initials: request.employee.initials,
      details: `${departmentName} · Reports to ${request.employee.manager}`,
    },
    leaveType: `${leaveTypeLabels[request.type]} leave`,
    dates: formatFullPeriod(request.start, request.end),
    duration: formatDays(request.days),
    appliedOn: formatDate(request.appliedOn),
    balance: `${formatDays(request.balanceBefore)} → ${formatDays(request.balanceBefore - request.days)}`,
    reason: request.reason,
    overlapNote: request.overlapNote,
  }
}

/**
 * Écran HR / All leave requests (6:338, frame « Review request ») : filtres, tableau des demandes avec
 * la ligne sélectionnée et panneau de revue (400 px). Filtres appliqués côté client (Q8). *Approve*
 * passe la demande en *Approved* et affiche le toast ; *Reject* exige un commentaire et passe la
 * demande en *Rejected* (Q6). Une demande déjà traitée s'ouvre en lecture seule.
 */
export function AllLeaveRequests({
  data,
  defaultSelectedId,
  defaultFilters,
  onApprove,
  onReject,
  toastDuration,
  onSearch,
  onOpenNotifications,
  onUserClick,
}: AllLeaveRequestsProps) {
  const { user } = data
  const [requests, setRequests] = useState(data.requests)
  const [selectedId, setSelectedId] = useState<string | null>(
    defaultSelectedId === undefined ? (data.requests[0]?.id ?? null) : defaultSelectedId,
  )
  const [filters, setFilters] = useState<AllLeaveRequestsFilters>({
    status: ALL,
    department: ALL,
    leaveType: ALL,
    month: ALL,
    ...defaultFilters,
  })
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const departmentNames = useMemo(
    () => new Map(data.departments.map((department) => [department.id, department.name])),
    [data.departments],
  )
  const departmentName = (request: HrLeaveRequest) =>
    departmentNames.get(request.employee.departmentId) ?? request.employee.departmentId

  const departmentOptions: SelectOption[] = [
    { value: ALL, label: 'Department' },
    ...data.departments.map((department) => ({ value: department.id, label: department.name })),
  ]
  const monthOptions: SelectOption[] = [
    { value: ALL, label: 'Date range' },
    ...[...new Set(data.requests.flatMap(monthsOf))].sort().map((month) => ({ value: month, label: formatMonth(month) })),
  ]

  const rows = requests.filter(
    (request) =>
      (filters.status === ALL || request.status === filters.status) &&
      (filters.department === ALL || request.employee.departmentId === filters.department) &&
      (filters.leaveType === ALL || request.type === filters.leaveType) &&
      (filters.month === ALL || monthsOf(request).includes(filters.month)),
  )
  const selected = requests.find((request) => request.id === selectedId)

  const setFilter = <Key extends keyof AllLeaveRequestsFilters>(key: Key, value: AllLeaveRequestsFilters[Key]) =>
    setFilters((current) => ({ ...current, [key]: value }))

  const decide = (request: HrLeaveRequest, status: LeaveStatus) =>
    setRequests((current) => current.map((item) => (item.id === request.id ? { ...item, status } : item)))

  const approve = (request: HrLeaveRequest, comment: string) => {
    decide(request, 'approved')
    setToasts((current) => [
      ...current,
      {
        id: `approved-${request.id}`,
        title: 'Request approved',
        description: `${request.employee.name} was notified about the ${formatShortPeriod(request.start, request.end)} leave`,
      },
    ])
    onApprove?.(request, comment)
  }

  const reject = (request: HrLeaveRequest, comment: string) => {
    decide(request, 'rejected')
    onReject?.(request, comment)
  }

  // Largeurs des cellules 6:430 à 6:434 (190, 90, 110 et 40 px, plus l'écart de 12 et le padding de
  // 20 de la première) sur un tableau de 710 px à 1440 px, en proportions.
  const columns: DataTableColumn<HrLeaveRequest>[] = [
    {
      key: 'employee',
      header: 'Employee',
      width: '31.27%',
      render: (request) => (
        <PersonCell
          size="sm"
          name={request.employee.name}
          initials={request.employee.initials}
          secondary={departmentName(request)}
        />
      ),
    },
    { key: 'type', header: 'Type', width: '14.37%', emphasis: 'primary', render: (request) => leaveTypeLabels[request.type] },
    { key: 'dates', header: 'Dates', width: '17.18%', render: (request) => formatShortPeriod(request.start, request.end) },
    { key: 'days', header: 'Days', width: '7.32%' },
    { key: 'status', header: 'Status', render: (request) => <StatusBadge status={request.status} /> },
  ]

  return (
    <AppShell
      leading="auto"
      sidebar={
        <Sidebar
          items={hrNavItems}
          footerItems={hrFooterItems}
          active="leave"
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
      <PageHeader title="All leave requests" subtitle="Select a request to review it" />

      {/* Columns 6:404 : demandes fluides (712 à 1440 px), panneau de 400, écart 24, alignés en haut. */}
      <div className={styles.columns}>
        {/* Requests 6:405 : filtres puis tableau, écart 16. */}
        <div className={styles.requests}>
          <FiltersBar label="Filter leave requests">
            <Select
              size="md"
              aria-label="Status"
              options={statusOptions}
              value={filters.status}
              onChange={(event) => setFilter('status', event.target.value as StatusFilter)}
            />
            <Select
              size="md"
              aria-label="Department"
              options={departmentOptions}
              value={filters.department}
              onChange={(event) => setFilter('department', event.target.value)}
            />
            <Select
              size="md"
              aria-label="Leave type"
              options={leaveTypeOptions}
              value={filters.leaveType}
              onChange={(event) => setFilter('leaveType', event.target.value as HrLeaveType | 'all')}
            />
            <Select
              size="md"
              aria-label="Date range"
              options={monthOptions}
              value={filters.month}
              onChange={(event) => setFilter('month', event.target.value)}
            />
          </FiltersBar>

          {/* Requests table 6:423 : carte à plat sans en-tête, le tableau commence par sa ligne de titres. */}
          <Card variant="flush" aria-label="Leave requests">
            <DataTable
              caption="Leave requests"
              columns={columns}
              rows={rows}
              getRowId={(request) => request.id}
              selectedId={selected?.id}
              onRowClick={(request) => setSelectedId(request.id)}
              empty={
                <EmptyState
                  icon="calendar-empty"
                  title="No matching requests"
                  headingLevel={2}
                  description="Change the filters to see more leave requests."
                />
              }
            />
          </Card>
        </div>

        {selected && (
          <ReviewPanel
            key={selected.id}
            request={toReviewRequest(selected, departmentName(selected))}
            onApprove={selected.status === 'pending' ? (comment) => approve(selected, comment) : undefined}
            onReject={selected.status === 'pending' ? (comment) => reject(selected, comment) : undefined}
            onClose={() => setSelectedId(null)}
          />
        )}
      </div>

      <ToastRegion
        toasts={toasts}
        onDismiss={(id) => setToasts((current) => current.filter((toast) => toast.id !== id))}
        duration={toastDuration}
      />
    </AppShell>
  )
}
