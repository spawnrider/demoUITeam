import { useState, type MouseEventHandler } from 'react'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { BalanceMeter } from '../../components/BalanceMeter/BalanceMeter.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { Card } from '../../components/Card/Card.tsx'
import { DataTable, type DataTableColumn } from '../../components/DataTable/DataTable.tsx'
import { EmptyState } from '../../components/EmptyState/EmptyState.tsx'
import { FiltersBar } from '../../components/FiltersBar/FiltersBar.tsx'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { Pagination } from '../../components/Pagination/Pagination.tsx'
import { PersonCell } from '../../components/PersonCell/PersonCell.tsx'
import { SearchField } from '../../components/SearchField/SearchField.tsx'
import { Select } from '../../components/Select/Select.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { hrFooterItems, hrNavItems } from '../../components/Sidebar/hrNav.ts'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import styles from './LeaveBalances.module.css'

/** Types de congé à quota affichés en jauge (Casual, Sick, Earned). */
export type QuotaLeaveType = 'casual' | 'sick' | 'earned'

/** Soldes d'un employé pour une année : jours restants par type et congé sans solde pris. */
export interface YearBalance {
  remaining: Record<QuotaLeaveType, number>
  unpaidTaken: number
}

export interface EmployeeBalance {
  id: string
  name: string
  initials: string
  department: string
  /** Soldes par année (`'2026'`) ; un employé sans entrée pour l'année n'est pas listé. */
  balances: Record<string, YearBalance>
}

/** Profil RH de la top bar et de la sidebar (22:881). */
export interface HrUser {
  name: string
  initials: string
  /** Intitulé de poste (« HR manager »). */
  jobTitle: string
  /** Rôle affiché dans la top bar (« HR admin »). */
  role: string
}

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface LeaveBalancesData {
  user: HrUser
  hasUnreadNotifications: boolean
  notifications?: NotificationData[]
  /** Quotas annuels par type (12, 8, 18). */
  quotas: Record<QuotaLeaveType, number>
  /** Années proposées par le filtre, la première étant sélectionnée. */
  years: string[]
  departments: string[]
  employees: EmployeeBalance[]
}

export interface LeaveBalancesProps {
  data: LeaveBalancesData
  /** Employés par page (8 dans 10:630). */
  pageSize?: number
  /** Bouton « Export » : inerte sans gestionnaire (Q8, non maquetté). */
  onExport?: MouseEventHandler<HTMLButtonElement>
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

const NOT_DESIGNED = 'Non maquetté'
const ALL_DEPARTMENTS = 'all'

const QUOTA_COLUMNS: { type: QuotaLeaveType; header: string }[] = [
  { type: 'casual', header: 'Casual' },
  { type: 'sick', header: 'Sick' },
  { type: 'earned', header: 'Earned' },
]

interface BalanceRow {
  employee: EmployeeBalance
  balance: YearBalance
}

/**
 * Écran HR / Leave balances (10:545) : en-tête avec Export, barre de filtres (recherche, département,
 * année), puis tableau des soldes restants paginé. Filtres et pagination appliqués côté client (Q8).
 */
export function LeaveBalances({
  data,
  pageSize = 8,
  onExport,
  onSearch,
  onOpenNotifications,
  onUserClick,
}: LeaveBalancesProps) {
  const { user } = data
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState(ALL_DEPARTMENTS)
  const [year, setYear] = useState(data.years[0])
  const [page, setPage] = useState(0)

  const needle = query.trim().toLowerCase()
  const rows: BalanceRow[] = data.employees.flatMap((employee) => {
    const balance = employee.balances[year]
    if (!balance) return []
    if (department !== ALL_DEPARTMENTS && employee.department !== department) return []
    if (needle && !employee.name.toLowerCase().includes(needle)) return []
    return [{ employee, balance }]
  })

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize))
  const currentPage = Math.min(page, pageCount - 1)
  const pageRows = rows.slice(currentPage * pageSize, (currentPage + 1) * pageSize)

  // Un changement de filtre ramène à la première page.
  const filter = <T,>(set: (value: T) => void) => (value: T) => {
    set(value)
    setPage(0)
  }

  // Cellules 10:638 à 10:643 (240, 150, 3 × 130, reste) : largeur de chaque colonne à 1440 px,
  // padding et écart de 12 compris, rapportée au tableau de 1134 px, pour tenir dès 1280 px.
  const columns: DataTableColumn<BalanceRow>[] = [
    {
      key: 'employee',
      header: 'Employee',
      width: '23.99%',
      render: ({ employee }) => (
        <PersonCell size="sm" name={employee.name} initials={employee.initials} secondary={employee.department} />
      ),
    },
    { key: 'department', header: 'Department', width: '14.29%', render: ({ employee }) => employee.department },
    ...QUOTA_COLUMNS.map(
      ({ type, header }): DataTableColumn<BalanceRow> => ({
        key: type,
        header,
        width: '12.52%',
        render: ({ employee, balance }) => (
          <BalanceMeter
            remaining={balance.remaining[type]}
            total={data.quotas[type]}
            label={`${header} leave balance, ${employee.name}`}
          />
        ),
      }),
    ),
    // Libellé repris tel quel de la maquette, y compris « 1 days » (Q10).
    { key: 'unpaid', header: 'Unpaid leave taken', render: ({ balance }) => `${balance.unpaidTaken} days` },
  ]

  const from = rows.length === 0 ? 0 : currentPage * pageSize + 1
  const to = currentPage * pageSize + pageRows.length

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
      <PageHeader
        title="Leave balances"
        subtitle={`Remaining leave for every employee in ${year}`}
        actions={
          <Button
            variant="secondary"
            iconStart="download"
            onClick={onExport}
            title={onExport ? undefined : NOT_DESIGNED}
          >
            Export
          </Button>
        }
      />

      {/* Toolbar 10:616 : recherche de 280, puis filtres de département et d'année (8/12, 13 · 500). */}
      <FiltersBar label="Filter leave balances" searchWidth={280}>
        <SearchField
          variant="toolbar"
          className={styles.search}
          placeholder="Search employee"
          value={query}
          onChange={(event) => filter(setQuery)(event.target.value)}
        />
        <Select
          size="md"
          aria-label="Department"
          value={department}
          onChange={(event) => filter(setDepartment)(event.target.value)}
          options={[
            { value: ALL_DEPARTMENTS, label: 'All departments' },
            ...data.departments.map((name) => ({ value: name, label: name })),
          ]}
        />
        <Select
          size="md"
          aria-label="Year"
          value={year}
          onChange={(event) => filter(setYear)(event.target.value)}
          options={data.years.map((value) => ({ value, label: `Year: ${value}` }))}
        />
      </FiltersBar>

      {/* Balances table 10:630 : carte à plat, en-tête de colonnes directement en haut, pagination en pied. */}
      <Card variant="flush" aria-label="Leave balances">
        <DataTable
          caption={`Leave balances ${year}`}
          columns={columns}
          rows={pageRows}
          getRowId={({ employee }) => employee.id}
          // État vide non dessiné : EmptyState minimal, sans pagination.
          empty={<EmptyState icon="search" title="No employees match these filters" />}
          footer={
            rows.length > 0 ? (
              <Pagination
                from={from}
                to={to}
                total={rows.length}
                unit="employees"
                onPrevious={() => setPage(currentPage - 1)}
                onNext={() => setPage(currentPage + 1)}
              />
            ) : undefined
          }
        />
      </Card>
    </AppShell>
  )
}
