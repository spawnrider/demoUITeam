import type { MouseEventHandler } from 'react'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { Card } from '../../components/Card/Card.tsx'
import { CardHeader } from '../../components/Card/CardHeader.tsx'
import { Chip, type ChipTone } from '../../components/Chip/Chip.tsx'
import { DataTable, type DataTableColumn } from '../../components/DataTable/DataTable.tsx'
import type { DotTone } from '../../components/Dot/Dot.tsx'
import { InlineAlert } from '../../components/InlineAlert/InlineAlert.tsx'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { Select, type SelectOption } from '../../components/Select/Select.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { employeeFooterItems, employeeNavItems } from '../../components/Sidebar/employeeNav.ts'
import { StatCard } from '../../components/StatCard/StatCard.tsx'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import { WeeklyHoursChart, type WeeklyHoursDay } from '../../components/WeeklyHoursChart/WeeklyHoursChart.tsx'
import type { DashboardUser } from '../EmployeeDashboard/EmployeeDashboard.tsx'
import styles from './Attendance.module.css'

export type AttendanceStatus = 'in-progress' | 'present' | 'late' | 'on-leave'

/** Statuts du Daily log (25:864, 25:877, 25:889, 25:937) : libellé et ton du Chip. */
const attendanceStatuses: Record<AttendanceStatus, { label: string; tone: ChipTone }> = {
  'in-progress': { label: 'In progress', tone: 'neutral' },
  present: { label: 'Present', tone: 'success' },
  late: { label: 'Late', tone: 'warning' },
  'on-leave': { label: 'On leave', tone: 'brand' },
}

export interface AttendanceStat {
  id: string
  label: string
  value: string
  caption: string
  indicator: DotTone
}

export interface AttendanceLogEntry {
  /** Date déjà formatée, unique dans le mois (« Mon, 14 Dec »). */
  date: string
  checkIn: string
  checkOut: string
  hours: string
  status: AttendanceStatus
}

export interface AttendanceWeek {
  /** Sous-titre de la carte (« 7–11 Dec · 44h 24m total »). */
  label: string
  days: WeeklyHoursDay[]
  /** Minutes d'une barre pleine hauteur (voir `WeeklyHoursChart`). */
  max: number
  /** Note sous le graphique (25:987). */
  note: string
}

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface AttendanceData {
  user: DashboardUser
  hasUnreadNotifications: boolean
  /** Notifications ouvertes depuis la cloche (26:1112, Q2) ; le point non lu en découle alors. */
  notifications?: NotificationData[]
  /** Mois affiché (valeur d'une option de `months`). */
  month: string
  months: SelectOption[]
  /** Sous-titre de l'en-tête (« 10 working days so far this month »). */
  summary: string
  stats: AttendanceStat[]
  /** Texte d'aide de l'en-tête du Daily log (« Times are in IST »). */
  timeZoneNote: string
  log: AttendanceLogEntry[]
  week: AttendanceWeek
}

export interface AttendanceProps {
  data: AttendanceData
  /** Chargement : squelettes des statistiques et du tableau (Q8, non joué au démarrage). */
  loading?: boolean
  /** Choix du mois dans le Select de l'en-tête (25:806). */
  onMonthChange?: (month: string) => void
  /** Bouton « Regularise » (25:810) : sans gestionnaire, il reste inerte et titré « Non maquetté » (Q8). */
  onRegularise?: MouseEventHandler<HTMLButtonElement>
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

// Largeurs des cellules du « Daily log » 25:845 (172 puis 102 px padding compris sur un tableau
// de 770 à 1440 px), en proportions.
const logColumns: DataTableColumn<AttendanceLogEntry>[] = [
  { key: 'date', header: 'Date', width: '22.34%', emphasis: 'primary', skeleton: { width: 90 } },
  { key: 'checkIn', header: 'Check in', width: '13.25%', skeleton: { width: 50 } },
  { key: 'checkOut', header: 'Check out', width: '13.25%', skeleton: { width: 50 } },
  { key: 'hours', header: 'Hours', width: '13.25%', skeleton: { width: 50 } },
  {
    key: 'status',
    header: 'Status',
    skeleton: { width: 70, height: 20 },
    render: (row) => <Chip tone={attendanceStatuses[row.status].tone}>{attendanceStatuses[row.status].label}</Chip>,
  },
]

/**
 * Écran Employee / Attendance (25:736) : en-tête (mois + Regularise), 4 statistiques, puis
 * Daily log et Hours this week côte à côte.
 */
export function Attendance({
  data,
  loading = false,
  onMonthChange,
  onRegularise,
  onSearch,
  onOpenNotifications,
  onUserClick,
}: AttendanceProps) {
  const { user, week } = data

  return (
    <AppShell
      sidebar={
        <Sidebar
          items={employeeNavItems}
          footerItems={employeeFooterItems}
          active="attendance"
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
        title="Attendance"
        subtitle={data.summary}
        actions={
          <>
            <Select
              size="lg"
              aria-label="Month"
              options={data.months}
              value={data.month}
              onChange={(event) => onMonthChange?.(event.target.value)}
            />
            <Button
              variant="secondary"
              iconStart="clock"
              onClick={onRegularise}
              title={onRegularise ? undefined : 'Non maquetté'}
            >
              Regularise
            </Button>
          </>
        }
      />

      {/* Stats (25:819) : 4 colonnes égales, écart 16. */}
      <div className={styles.stats}>
        {data.stats.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            caption={stat.caption}
            indicator={stat.indicator}
            loading={loading}
          />
        ))}
      </div>

      {/* Lower (25:844) : Daily log fluide, Hours this week 340 px, écart 24, hauteurs naturelles. */}
      <div className={styles.lower}>
        <Card variant="flush" className={styles.logCard} aria-labelledby="attendance-log">
          <CardHeader
            title="Daily log"
            titleId="attendance-log"
            className={styles.logHeader}
            action={<span className={styles.hint}>{data.timeZoneNote}</span>}
          />
          <DataTable
            caption="Daily log"
            columns={logColumns}
            rows={data.log}
            getRowId={(row) => row.date}
            loading={loading}
            loadingRows={data.log.length}
          />
        </Card>

        <Card className={styles.weekCard} aria-labelledby="attendance-week">
          <CardHeader title="Hours this week" titleId="attendance-week" />
          <p className={styles.weekLabel}>{week.label}</p>
          <WeeklyHoursChart days={week.days} max={week.max} caption="Hours this week" />
          <InlineAlert icon={false}>{week.note}</InlineAlert>
        </Card>
      </div>
    </AppShell>
  )
}
