import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { DataTable, type DataTableColumn } from './DataTable.tsx'
import { Avatar } from '../Avatar/Avatar.tsx'
import { Button } from '../Button/Button.tsx'
import { Card } from '../Card/Card.tsx'
import { CardHeader } from '../Card/CardHeader.tsx'
import { Chip, type ChipTone } from '../Chip/Chip.tsx'
import { EmptyState } from '../EmptyState/EmptyState.tsx'
import { IconButton } from '../IconButton/IconButton.tsx'
import { Pagination } from '../Pagination/Pagination.tsx'
import { Select } from '../Select/Select.tsx'
import { Skeleton } from '../Skeleton/Skeleton.tsx'
import { StatusBadge } from '../StatusBadge/StatusBadge.tsx'
import type { LeaveStatus } from '../StatusBadge/statuses.ts'
import { Switch } from '../Switch/Switch.tsx'
import { TextLink } from '../TextLink/TextLink.tsx'
import styles from '../stories.module.css'
import local from './DataTable.stories.module.css'

const meta = {
  title: 'Organismes/DataTable',
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Tableau générique des 8 tableaux de la maquette : colonnes typées (`width` fixe en px ou relative en %, `minWidth`, `align`, `emphasis`, `render`), ligne sélectionnée (6:447), lignes cliquables, chargement (9:381), état vide (9:263) et pied (Pagination 10:908). À placer dans une `Card variant="flush"`.',
      },
    },
  },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

// --- Données de démo (textes de la maquette) ---

interface Application {
  id: string
  leaveType: string
  dates: string
  days: number
  appliedOn: string
  status: LeaveStatus
}

const applications: Application[] = [
  { id: 'a1', leaveType: 'Casual leave', dates: '18–19 Dec 2026', days: 2, appliedOn: '10 Dec 2026', status: 'pending' },
  { id: 'a2', leaveType: 'Sick leave', dates: '02 Dec 2026', days: 1, appliedOn: '02 Dec 2026', status: 'approved' },
  { id: 'a3', leaveType: 'Earned leave', dates: '24–31 Oct 2026', days: 6, appliedOn: '09 Oct 2026', status: 'approved' },
  { id: 'a4', leaveType: 'Casual leave', dates: '12 Sep 2026', days: 1, appliedOn: '10 Sep 2026', status: 'rejected' },
  { id: 'a5', leaveType: 'Earned leave', dates: '05–06 Aug 2026', days: 2, appliedOn: '01 Aug 2026', status: 'cancelled' },
]

// Largeurs des cellules 4:103 à 4:110.
const applicationColumns: DataTableColumn<Application>[] = [
  { key: 'leaveType', header: 'Leave type', width: 170, emphasis: 'primary', skeleton: { width: 110 } },
  { key: 'dates', header: 'Dates', width: 170, skeleton: { width: 120 } },
  { key: 'days', header: 'Days', width: 60, skeleton: { width: 30 } },
  { key: 'appliedOn', header: 'Applied on', width: 130, skeleton: { width: 90 } },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <StatusBadge status={row.status} />,
    skeleton: { width: 70, height: 22 },
  },
]

interface Request {
  id: string
  name: string
  initials: string
  department: string
  type: string
  dates: string
  days: number
  status: LeaveStatus
}

const requests: Request[] = [
  { id: 'r1', name: 'Priya Nair', initials: 'PN', department: 'Design', type: 'Casual', dates: '28–29 Dec', days: 2, status: 'pending' },
  { id: 'r2', name: 'Arjun Deshmukh', initials: 'AD', department: 'Engineering', type: 'Sick', dates: '14 Dec', days: 1, status: 'pending' },
  { id: 'r3', name: 'Meera Iyer', initials: 'MI', department: 'Finance', type: 'Earned', dates: '21–23 Dec', days: 3, status: 'pending' },
  { id: 'r4', name: 'Rohan Kulkarni', initials: 'RK', department: 'Sales', type: 'Casual', dates: '17 Dec', days: 1, status: 'approved' },
  { id: 'r5', name: 'Sneha Patil', initials: 'SP', department: 'Operations', type: 'Earned', dates: '04–08 Jan', days: 5, status: 'rejected' },
  { id: 'r6', name: 'Kavya Menon', initials: 'KM', department: 'Design', type: 'Sick', dates: '11 Dec', days: 1, status: 'cancelled' },
]

/** Cellule personne (6:435), en attendant `PersonCell` (UIT-26). */
function Person({ name, initials, secondary }: { name: string; initials: string; secondary: string }) {
  return (
    <span className={local.person}>
      <Avatar initials={initials} name={name} />
      <span className={local.personText}>
        <span className={local.personName}>{name}</span>
        <span className={local.personSecondary}>{secondary}</span>
      </span>
    </span>
  )
}

const personColumn: DataTableColumn<Request> = {
  key: 'employee',
  header: 'Employee',
  width: 190,
  render: (row) => <Person name={row.name} initials={row.initials} secondary={row.department} />,
}

// Largeurs des cellules 6:430 à 6:434.
const requestColumns: DataTableColumn<Request>[] = [
  personColumn,
  { key: 'type', header: 'Type', width: 90, emphasis: 'primary' },
  { key: 'dates', header: 'Dates', width: 110 },
  { key: 'days', header: 'Days', width: 40 },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
]

/** « My applications » (4:94) : carte à plat, filtre sm dans l'en-tête, lignes de 14. */
export const Default: Story = {
  render: () => (
    <div className={local.width752}>
      <Card variant="flush" aria-labelledby="table-applications">
        <CardHeader
          title="My applications"
          titleId="table-applications"
          action={
            <Select
              size="sm"
              aria-label="Filter by status"
              options={[{ value: 'all', label: 'All statuses' }]}
            />
          }
        />
        <DataTable
          caption="My applications"
          columns={applicationColumns}
          rows={applications}
          getRowId={(row) => row.id}
          density="comfortable"
        />
      </Card>
    </div>
  ),
}

/** « Requests table » (6:423) : ligne sélectionnée (6:447), lignes cliquables. */
export const Selected: Story = {
  render: function Render() {
    const [selectedId, setSelectedId] = useState('r1')
    return (
      <div className={local.width712}>
        <Card variant="flush">
          <DataTable
            caption="All leave requests"
            columns={requestColumns}
            rows={requests}
            getRowId={(row) => row.id}
            selectedId={selectedId}
            onRowClick={(row) => setSelectedId(row.id)}
          />
        </Card>
      </div>
    )
  },
}

/** « Pending requests » (6:176) : actions Approve / Reject sm dans la dernière colonne. */
export const RowActions: Story = {
  render: () => (
    <div className={local.width752}>
      <Card variant="flush" aria-labelledby="table-pending">
        <CardHeader
          title="Pending requests"
          titleId="table-pending"
          action={
            <TextLink weight="semibold" onClick={fn()}>
              View all
            </TextLink>
          }
        />
        <DataTable
          caption="Pending requests"
          columns={[
            personColumn,
            { key: 'type', header: 'Leave type', width: 90, emphasis: 'primary' },
            { key: 'dates', header: 'Dates', width: 110 },
            { key: 'days', header: 'Days', width: 44 },
            {
              key: 'actions',
              header: 'Actions',
              render: (row) => (
                <span className={local.actions}>
                  <Button size="sm" iconStart="check" aria-label={`Approve ${row.name}`} onClick={fn()}>
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    iconStart="x"
                    aria-label={`Reject ${row.name}`}
                    onClick={fn()}
                  >
                    Reject
                  </Button>
                </span>
              ),
            },
          ]}
          rows={requests.slice(0, 5)}
          getRowId={(row) => row.id}
        />
      </Card>
    </div>
  ),
}

interface LogDay {
  date: string
  checkIn: string
  checkOut: string
  hours: string
  status: string
  tone: ChipTone
}

const dailyLog: LogDay[] = [
  { date: 'Mon, 14 Dec', checkIn: '09:12', checkOut: '—', hours: '—', status: 'In progress', tone: 'neutral' },
  { date: 'Fri, 11 Dec', checkIn: '09:04', checkOut: '18:10', hours: '9h 06m', status: 'Present', tone: 'success' },
  { date: 'Thu, 10 Dec', checkIn: '09:31', checkOut: '18:02', hours: '8h 31m', status: 'Late', tone: 'warning' },
  { date: 'Wed, 09 Dec', checkIn: '09:00', checkOut: '17:58', hours: '8h 58m', status: 'Present', tone: 'success' },
  { date: 'Tue, 08 Dec', checkIn: '09:08', checkOut: '18:15', hours: '9h 07m', status: 'Present', tone: 'success' },
  { date: 'Mon, 07 Dec', checkIn: '09:02', checkOut: '17:45', hours: '8h 43m', status: 'Present', tone: 'success' },
  { date: 'Fri, 04 Dec', checkIn: '—', checkOut: '—', hours: '—', status: 'On leave', tone: 'brand' },
  { date: 'Thu, 03 Dec', checkIn: '09:10', checkOut: '18:00', hours: '8h 50m', status: 'Present', tone: 'success' },
  { date: 'Wed, 02 Dec', checkIn: '09:05', checkOut: '18:05', hours: '9h 00m', status: 'Present', tone: 'success' },
]

/** « Daily log » (25:845) : Chip de statut, texte d'aide dans l'en-tête de carte. */
export const WithChips: Story = {
  render: () => (
    <div className={local.width772}>
      <Card variant="flush" aria-labelledby="table-log">
        <CardHeader
          title="Daily log"
          titleId="table-log"
          action={<span className={local.hint}>Times are in IST</span>}
        />
        <DataTable
          caption="Daily log"
          columns={[
            { key: 'date', header: 'Date', width: 140, emphasis: 'primary' },
            { key: 'checkIn', header: 'Check in', width: 90 },
            { key: 'checkOut', header: 'Check out', width: 90 },
            { key: 'hours', header: 'Hours', width: 90 },
            {
              key: 'status',
              header: 'Status',
              render: (row) => (
                <Chip tone={row.tone} weight="medium">
                  {row.status}
                </Chip>
              ),
            },
          ]}
          rows={dailyLog}
          getRowId={(row) => row.date}
        />
      </Card>
    </div>
  ),
}

interface LeaveType {
  name: string
  quota: string
  carryForward: string
  pay: string
  attachment: string
}

const leaveTypes: LeaveType[] = [
  { name: 'Casual leave', quota: '12 days', carryForward: 'Up to 3 days', pay: 'Paid', attachment: 'Not required' },
  { name: 'Sick leave', quota: '8 days', carryForward: 'None', pay: 'Paid', attachment: 'After 2 days' },
  { name: 'Earned leave', quota: '18 days', carryForward: 'Up to 10 days', pay: 'Paid', attachment: 'Not required' },
  { name: 'Unpaid leave', quota: 'No limit', carryForward: 'None', pay: 'Unpaid', attachment: 'Not required' },
]

/** « Leave types » (10:997) : Switch dans la dernière colonne. */
export const WithSwitch: Story = {
  render: () => (
    <div className={local.width752}>
      <Card variant="flush">
        <DataTable
          caption="Leave types"
          columns={[
            { key: 'name', header: 'Leave type', width: 150, emphasis: 'primary' },
            { key: 'quota', header: 'Yearly quota', width: 90 },
            { key: 'carryForward', header: 'Carry forward', width: 110 },
            { key: 'pay', header: 'Pay', width: 70 },
            { key: 'attachment', header: 'Attachment', width: 120 },
            {
              key: 'active',
              header: 'Active',
              render: (row) => <Switch label={`${row.name} active`} defaultChecked />,
            },
          ]}
          rows={leaveTypes}
          getRowId={(row) => row.name}
        />
      </Card>
    </div>
  ),
}

interface Employee {
  name: string
  initials: string
  email: string
  department: string
  role: string
  manager: string
  casualLeft: string
  status: string
  tone: ChipTone
}

const employees: Employee[] = [
  { name: 'Priya Nair', initials: 'PN', email: 'priya.nair@orbitlabs.in', department: 'Design', role: 'Product designer', manager: 'Rahul Mehta', casualLeft: '8 days', status: 'Active', tone: 'success' },
  { name: 'Arjun Deshmukh', initials: 'AD', email: 'arjun.d@orbitlabs.in', department: 'Engineering', role: 'Backend engineer', manager: 'Sameer Joshi', casualLeft: '10 days', status: 'Active', tone: 'success' },
  { name: 'Meera Iyer', initials: 'MI', email: 'meera.iyer@orbitlabs.in', department: 'Finance', role: 'Accounts executive', manager: 'Pooja Rane', casualLeft: '6 days', status: 'Active', tone: 'success' },
  { name: 'Rohan Kulkarni', initials: 'RK', email: 'rohan.k@orbitlabs.in', department: 'Sales', role: 'Account manager', manager: 'Nitin Gaikwad', casualLeft: '4 days', status: 'Active', tone: 'success' },
  { name: 'Sneha Patil', initials: 'SP', email: 'sneha.patil@orbitlabs.in', department: 'Operations', role: 'Operations lead', manager: 'Farah Khan', casualLeft: '1 day', status: 'Active', tone: 'success' },
  { name: 'Kavya Menon', initials: 'KM', email: 'kavya.m@orbitlabs.in', department: 'Design', role: 'UI designer', manager: 'Rahul Mehta', casualLeft: '9 days', status: 'On leave', tone: 'brand' },
  { name: 'Vikram Shah', initials: 'VS', email: 'vikram.shah@orbitlabs.in', department: 'Engineering', role: 'Frontend engineer', manager: 'Sameer Joshi', casualLeft: '7 days', status: 'On leave', tone: 'brand' },
  { name: 'Neha Joshi', initials: 'NJ', email: 'neha.joshi@orbitlabs.in', department: 'Finance', role: 'Payroll analyst', manager: 'Pooja Rane', casualLeft: '11 days', status: 'Probation', tone: 'warning' },
]

/**
 * « Employees table » (26:939) : cellule personne avec e-mail et Pagination en pied. Dans la
 * maquette, les colonnes de 26:946 sont réparties sur la largeur : les largeurs reprennent
 * l'écart de chaque colonne à la suivante.
 */
export const WithPagination: Story = {
  render: () => (
    <div className={local.width1136}>
      <Card variant="flush">
        <DataTable
          caption="Employees"
          columns={[
            {
              key: 'employee',
              header: 'Employee',
              width: 287,
              render: (row) => <Person name={row.name} initials={row.initials} secondary={row.email} />,
            },
            { key: 'department', header: 'Department', width: 157 },
            { key: 'role', header: 'Role', width: 197 },
            { key: 'manager', header: 'Manager', width: 167 },
            { key: 'casualLeft', header: 'Casual left', width: 127, emphasis: 'primary' },
            {
              key: 'status',
              header: 'Status',
              render: (row) => (
                <Chip tone={row.tone} weight="medium">
                  {row.status}
                </Chip>
              ),
            },
          ]}
          rows={employees}
          getRowId={(row) => row.email}
          footer={<Pagination from={1} to={8} total={62} unit="employees" onPrevious={fn()} onNext={fn()} />}
        />
      </Card>
    </div>
  ),
}

interface Payslip {
  month: string
  gross: string
  deductions: string
  net: string
  paidOn: string
}

const payslips: Payslip[] = [
  { month: 'October 2026', gross: '₹78,000', deductions: '₹15,600', net: '₹62,400', paidOn: '31 Oct 2026' },
  { month: 'September 2026', gross: '₹78,000', deductions: '₹15,600', net: '₹62,400', paidOn: '30 Sep 2026' },
  { month: 'August 2026', gross: '₹78,000', deductions: '₹16,100', net: '₹61,900', paidOn: '31 Aug 2026' },
  { month: 'July 2026', gross: '₹78,000', deductions: '₹15,600', net: '₹62,400', paidOn: '31 Jul 2026' },
]

// Historique 25:1125 à 1440 px : 251 puis 201 px (padding compris) sur un tableau de 1134.
const payslipColumns: DataTableColumn<Payslip>[] = [
  { key: 'month', header: 'Month', width: '22.13%', minWidth: 120, emphasis: 'primary' },
  { key: 'gross', header: 'Gross', width: '17.72%', minWidth: 64 },
  { key: 'deductions', header: 'Deductions', width: '17.72%', minWidth: 64 },
  { key: 'net', header: 'Net pay', width: '17.72%', minWidth: 64, emphasis: 'primary' },
  { key: 'paidOn', header: 'Paid on', width: '17.72%', minWidth: 90 },
  {
    key: 'download',
    header: 'Download',
    align: 'end',
    render: (row) => <IconButton icon="download" label={`Download ${row.month} payslip`} onClick={fn()} />,
  },
]

/**
 * Largeurs relatives (« History » de Payslips 25:1125) : la même définition de colonnes dans la
 * carte de 1136 (écran à 1440 px) et de 976 (écran à 1280 px). Les colonnes gardent leurs
 * proportions, sans descendre sous leur contenu ni sous `minWidth` : « Download » reste visible.
 */
export const RelativeWidths: Story = {
  render: () => (
    <div className={local.stack}>
      {[local.width1136, local.width976].map((width, index) => (
        <div key={width} className={width}>
          <Card variant="flush" aria-labelledby={`table-relative-${index}`}>
            <CardHeader title={index === 0 ? 'History · 1440 px' : 'History · 1280 px'} titleId={`table-relative-${index}`} />
            <DataTable caption="Payslip history" columns={payslipColumns} rows={payslips} getRowId={(row) => row.month} />
          </Card>
        </div>
      ))}
    </div>
  ),
}

/** Chargement (9:377) : 5 lignes de squelettes, sans en-tête de colonnes. */
export const Loading: Story = {
  render: () => (
    <div className={local.width752}>
      <Card variant="flush" aria-labelledby="table-loading">
        <CardHeader title="My applications" titleId="table-loading" action={<Skeleton width={100} height={30} />} />
        <DataTable
          caption="My applications"
          columns={applicationColumns}
          rows={[]}
          getRowId={(row) => row.id}
          loading
        />
      </Card>
    </div>
  ),
}

/** État vide (9:263) : le slot `empty` remplace l'en-tête et les lignes. */
export const Empty: Story = {
  render: () => (
    <div className={local.width752}>
      <Card variant="flush" aria-labelledby="table-empty">
        <CardHeader title="My applications" titleId="table-empty" />
        <DataTable
          caption="My applications"
          columns={applicationColumns}
          rows={[]}
          getRowId={(row) => row.id}
          empty={
            <EmptyState
              icon="calendar-empty"
              title="No applications yet"
              description="When you apply for leave, your requests and their status will appear here."
              action={
                <Button iconStart="plus" onClick={fn()}>
                  Apply for leave
                </Button>
              }
            />
          }
        />
      </Card>
    </div>
  ),
}
