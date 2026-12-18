import { useState, type MouseEventHandler } from 'react'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { Card } from '../../components/Card/Card.tsx'
import { Chip, type ChipTone } from '../../components/Chip/Chip.tsx'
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
import styles from './Employees.module.css'

/** Utilisateur RH connecté (sidebar 26:833, top bar 26:893). */
export interface HrUser {
  name: string
  initials: string
  /** Intitulé de poste du profil de la sidebar (« HR manager »). */
  jobTitle: string
  /** Libellé de la pastille de rôle de la top bar (« HR admin »). */
  role: string
}

export type EmployeeStatus = 'active' | 'on-leave' | 'probation'

export interface Employee {
  id: string
  name: string
  initials: string
  email: string
  department: string
  /** Intitulé de poste (« Product designer »). */
  role: string
  manager: string
  /** Solde de congés *casual* restant, en jours. */
  casualLeft: number
  status: EmployeeStatus
}

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface EmployeesData {
  user: HrUser
  hasUnreadNotifications: boolean
  /** Notifications ouvertes depuis la cloche (Q2) ; le point non lu en découle alors. */
  notifications?: NotificationData[]
  /** Départements proposés dans le filtre, dans l'ordre d'affichage. */
  departments: string[]
  employees: Employee[]
}

export interface EmployeesProps {
  data: EmployeesData
  /** Lignes par page : 8 dans la maquette (« Showing 1–8 of 62 employees »). */
  pageSize?: number
  /** Boutons de l'en-tête : inertes sans gestionnaire (Q8, non maquettés). */
  onExport?: MouseEventHandler<HTMLButtonElement>
  onAddEmployee?: MouseEventHandler<HTMLButtonElement>
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

const NOT_DESIGNED = 'Non maquetté'
const ALL = 'all'

/** Pastilles de statut 26:963 (Active), 26:1058 (On leave), 26:1096 (Probation). */
const STATUSES: { status: EmployeeStatus; label: string; tone: ChipTone }[] = [
  { status: 'active', label: 'Active', tone: 'success' },
  { status: 'on-leave', label: 'On leave', tone: 'brand' },
  { status: 'probation', label: 'Probation', tone: 'warning' },
]

const formatDays = (days: number) => `${days} ${days === 1 ? 'day' : 'days'}`

/**
 * Écran HR / Employees (26:832) : en-tête (Export, Add employee), barre de filtres, tableau paginé.
 * Recherche par nom ou e-mail et filtres appliqués côté client (Q8) ; un changement de filtre
 * revient à la première page.
 */
export function Employees({
  data,
  pageSize = 8,
  onExport,
  onAddEmployee,
  onSearch,
  onOpenNotifications,
  onUserClick,
}: EmployeesProps) {
  const { user } = data
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState(ALL)
  const [status, setStatus] = useState(ALL)
  const [page, setPage] = useState(0)

  const needle = query.trim().toLowerCase()
  const filtered = data.employees.filter(
    (employee) =>
      (department === ALL || employee.department === department) &&
      (status === ALL || employee.status === status) &&
      (needle === '' ||
        employee.name.toLowerCase().includes(needle) ||
        employee.email.toLowerCase().includes(needle)),
  )
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, pageCount - 1)
  const rows = filtered.slice(currentPage * pageSize, (currentPage + 1) * pageSize)
  const from = currentPage * pageSize + 1
  const departmentCount = new Set(data.employees.map((employee) => employee.department)).size

  const filterBy = (setter: (value: string) => void) => (value: string) => {
    setter(value)
    setPage(0)
  }

  // Largeurs du tableau 26:939 : cellules Figma (250, 120, 160, 130, 90) élargies de l'espace que la
  // ligne répartit entre elles à 1440 px (justify-between, 48,8 px), sur un tableau de 1134 px,
  // en proportions pour tenir dans la carte dès 1280 px. « Status » prend la place restante.
  const columns: DataTableColumn<Employee>[] = [
    {
      key: 'employee',
      header: 'Employee',
      width: '28.11%',
      render: (employee) => <PersonCell name={employee.name} initials={employee.initials} secondary={employee.email} />,
      skeleton: { width: 180, height: 32 },
    },
    { key: 'department', header: 'Department', width: '14.89%' },
    { key: 'role', header: 'Role', width: '18.41%' },
    { key: 'manager', header: 'Manager', width: '15.77%' },
    {
      key: 'casualLeft',
      header: 'Casual left',
      width: '12.24%',
      emphasis: 'primary',
      render: (employee) => formatDays(employee.casualLeft),
    },
    {
      key: 'status',
      header: 'Status',
      render: (employee) => {
        const chip = STATUSES.find((item) => item.status === employee.status)!
        return (
          <Chip tone={chip.tone} weight="medium">
            {chip.label}
          </Chip>
        )
      },
    },
  ]

  return (
    <AppShell
      sidebar={
        <Sidebar
          items={hrNavItems}
          footerItems={hrFooterItems}
          active="employees"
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
          searchPlaceholder="Search people"
          onSearch={onSearch}
          onOpenNotifications={onOpenNotifications}
        />
      }
    >
      <PageHeader
        title="Employees"
        subtitle={`${data.employees.length} people across ${departmentCount} departments`}
        actions={
          <>
            <Button
              variant="secondary"
              iconStart="download"
              onClick={onExport}
              title={onExport ? undefined : NOT_DESIGNED}
            >
              Export
            </Button>
            <Button iconStart="plus" onClick={onAddEmployee} title={onAddEmployee ? undefined : NOT_DESIGNED}>
              Add employee
            </Button>
          </>
        }
      />

      {/* Barre d'outils 26:925 : recherche de 300 puis deux filtres lg (padding 9/12). */}
      <FiltersBar label="Employee filters" searchWidth={300}>
        <SearchField
          variant="toolbar"
          placeholder="Search by name or email"
          value={query}
          onChange={(event) => filterBy(setQuery)(event.target.value)}
        />
        <Select
          size="lg"
          aria-label="Department"
          value={department}
          onChange={(event) => filterBy(setDepartment)(event.target.value)}
          options={[
            { value: ALL, label: 'All departments' },
            ...data.departments.map((name) => ({ value: name, label: name })),
          ]}
        />
        <Select
          size="lg"
          aria-label="Status"
          value={status}
          onChange={(event) => filterBy(setStatus)(event.target.value)}
          options={[{ value: ALL, label: 'All statuses' }, ...STATUSES.map((item) => ({ value: item.status, label: item.label }))]}
        />
      </FiltersBar>

      {/* Tableau 26:939 : carte à plat sans en-tête, pied « Showing 1–8 of 62 employees » (26:1110). */}
      <Card variant="flush" aria-label="Employees">
        <DataTable
          className={styles.table}
          caption="Employees"
          columns={columns}
          rows={rows}
          getRowId={(employee) => employee.id}
          // Aucun résultat : état non dessiné, on reprend EmptyState sans action (à confirmer).
          empty={
            <EmptyState
              icon="users"
              title="No employees found"
              description="Try another name, email or filter."
            />
          }
          footer={
            filtered.length > 0 && (
              <Pagination
                from={from}
                to={from + rows.length - 1}
                total={filtered.length}
                unit="employees"
                label="Employees pages"
                onPrevious={() => setPage(currentPage - 1)}
                onNext={() => setPage(currentPage + 1)}
              />
            )
          }
        />
      </Card>
    </AppShell>
  )
}
