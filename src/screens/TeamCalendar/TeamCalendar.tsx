import { useState, type MouseEventHandler } from 'react'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { CalendarLegend, type CalendarLegendItem } from '../../components/CalendarLegend/CalendarLegend.tsx'
import { MonthCalendar, type CalendarEvent } from '../../components/MonthCalendar/MonthCalendar.tsx'
import { addMonths, datesBetween, formatMonth } from '../../components/MonthCalendar/calendarDates.ts'
import { MonthSwitcher } from '../../components/MonthSwitcher/MonthSwitcher.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { Select } from '../../components/Select/Select.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { hrFooterItems, hrNavItems } from '../../components/Sidebar/hrNav.ts'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import styles from './TeamCalendar.module.css'

export type TeamLeaveType = 'casual' | 'sick' | 'earned'

/** Utilisateur RH connecté (sidebar 0:493, top bar 10:372). */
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

/** Congé d'un employé, bornes ISO comprises (week-ends inclus s'ils sont dans la période). */
export interface TeamLeave {
  id: string
  /** Nom court affiché dans la puce (« Neha J. »). */
  person: string
  departmentId: string
  type: TeamLeaveType
  start: string
  end: string
  /** Demande en attente : puce en pointillés (10:502). */
  pending?: boolean
}

export interface Holiday {
  date: string
  name: string
}

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface TeamCalendarData {
  user: HrUser
  hasUnreadNotifications: boolean
  /** Notifications RH du tiroir de la cloche (Q2) ; sans elles, la cloche ne fait que signaler. */
  notifications?: NotificationData[]
  /** Date du jour figée (`AAAA-MM-JJ`) : mois affiché au départ et cible de « Today ». */
  today: string
  departments: Department[]
  leaves: TeamLeave[]
  holidays: Holiday[]
}

export interface TeamCalendarProps {
  data: TeamCalendarData
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

const LEAVE_TYPES: { type: TeamLeaveType; label: string }[] = [
  { type: 'casual', label: 'Casual' },
  { type: 'sick', label: 'Sick' },
  { type: 'earned', label: 'Earned' },
]

const LEGEND: CalendarLegendItem[] = [...LEAVE_TYPES, { type: 'holiday', label: 'Holiday' }]

const ALL = 'all'

/**
 * Écran HR / Team calendar (10:320) : en-tête et légende, sélecteur de mois et filtres, grille du mois.
 * Navigation entre les mois et filtres appliqués côté client (Q8). Les jours fériés concernent toute
 * l'entreprise : ils restent affichés quels que soient les filtres.
 */
export function TeamCalendar({ data, onSearch, onOpenNotifications, onUserClick }: TeamCalendarProps) {
  const { user } = data
  const currentMonth = data.today.slice(0, 7)
  const [month, setMonth] = useState(currentMonth)
  const [department, setDepartment] = useState(ALL)
  const [leaveType, setLeaveType] = useState(ALL)

  const leaveEvents: CalendarEvent[] = data.leaves
    .filter((leave) => department === ALL || leave.departmentId === department)
    .filter((leave) => leaveType === ALL || leave.type === leaveType)
    .flatMap((leave) =>
      datesBetween(leave.start, leave.end).map((date) => ({
        id: `${leave.id}-${date}`,
        date,
        label: leave.person,
        type: leave.type,
        pending: leave.pending,
        description: `${LEAVE_TYPES.find((item) => item.type === leave.type)?.label} leave`,
      })),
    )
  // Jours fériés en premier dans la journée, puis les congés dans l'ordre des données.
  const events: CalendarEvent[] = [
    ...data.holidays.map((holiday) => ({
      id: `holiday-${holiday.date}`,
      date: holiday.date,
      label: holiday.name,
      type: 'holiday' as const,
      description: 'Holiday',
    })),
    ...leaveEvents,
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
      <PageHeader
        title="Team calendar"
        subtitle="See who is out and spot overlaps before you approve"
        actions={<CalendarLegend items={LEGEND} note="Dashed = pending" />}
      />

      {/* Controls 10:401 : sélecteur de mois à gauche, filtres à droite (écart 8). */}
      <div className={styles.controls}>
        <MonthSwitcher
          month={formatMonth(month)}
          onPrevious={() => setMonth((value) => addMonths(value, -1))}
          onNext={() => setMonth((value) => addMonths(value, 1))}
          onToday={() => setMonth(currentMonth)}
        />
        <div className={styles.filters}>
          <Select
            size="md"
            aria-label="Department"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            options={[
              { value: ALL, label: 'All departments' },
              ...data.departments.map((item) => ({ value: item.id, label: item.name })),
            ]}
          />
          <Select
            size="md"
            aria-label="Leave type"
            value={leaveType}
            onChange={(event) => setLeaveType(event.target.value)}
            options={[
              { value: ALL, label: 'All leave types' },
              ...LEAVE_TYPES.map((item) => ({ value: item.type, label: `${item.label} leave` })),
            ]}
          />
        </div>
      </div>

      <MonthCalendar month={month} events={events} today={data.today} label={`Team calendar, ${formatMonth(month)}`} />
    </AppShell>
  )
}
