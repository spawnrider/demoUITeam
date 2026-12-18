import type { MouseEventHandler } from 'react'
import { AnnouncementsCard, type Announcement } from '../../components/AnnouncementsCard/AnnouncementsCard.tsx'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { LeaveBalanceCard, type LeaveBalance } from '../../components/LeaveBalanceCard/LeaveBalanceCard.tsx'
import { MyRequestsCard, type LeaveRequest } from '../../components/MyRequestsCard/MyRequestsCard.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { QuickActionsBar, type QuickActionItem } from '../../components/QuickActionsBar/QuickActionsBar.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { employeeFooterItems, employeeNavItems } from '../../components/Sidebar/employeeNav.ts'
import { TodayCard, type TodayCardProps } from '../../components/TodayCard/TodayCard.tsx'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import { WhoIsOutCard, type WhoIsOutPerson } from '../../components/WhoIsOutCard/WhoIsOutCard.tsx'
import styles from './EmployeeDashboard.module.css'

export interface DashboardUser {
  name: string
  /** Prénom repris dans la salutation (« Good morning, Priya »). */
  firstName: string
  initials: string
  /** Intitulé de poste (profil de la sidebar, « Product designer »). */
  jobTitle: string
  /** Équipe affichée après la date (« Product design »). */
  team: string
  /** Libellé de la pastille de rôle de la top bar (« Employee »). */
  role: string
}

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface EmployeeDashboardData {
  user: DashboardUser
  /** Salutation fournie par les données : sa variation selon l'heure n'est pas spécifiée (Q9). */
  greeting: string
  /** Date du jour déjà formatée (« Monday, 14 December »). */
  dateLabel: string
  hasUnreadNotifications: boolean
  /** Notifications ouvertes depuis la cloche (26:1112, Q2) ; le point non lu en découle alors. */
  notifications?: NotificationData[]
  quickActions: QuickActionItem[]
  today: Omit<TodayCardProps, 'onCheckOut' | 'className'>
  leaveBalances: LeaveBalance[]
  requests: LeaveRequest[]
  nextStep?: string
  peopleOut: WhoIsOutPerson[]
  announcements: Announcement[]
}

export interface EmployeeDashboardProps {
  data: EmployeeDashboardData
  /** Bouton « Apply for leave » de l'en-tête (24:808). */
  onApplyForLeave?: MouseEventHandler<HTMLButtonElement>
  onCheckOut?: MouseEventHandler<HTMLButtonElement>
  /** Liens « View all » et « Team calendar » : non affichés sans gestionnaire (cibles hors périmètre, Q10). */
  onViewAllBalances?: MouseEventHandler<HTMLElement>
  onViewAllRequests?: MouseEventHandler<HTMLElement>
  onOpenTeamCalendar?: MouseEventHandler<HTMLElement>
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

/** Écran Employee / Dashboard (24:735) : AppShell, en-tête, actions rapides et deux lignes de cartes. */
export function EmployeeDashboard({
  data,
  onApplyForLeave,
  onCheckOut = () => {},
  onViewAllBalances,
  onViewAllRequests,
  onOpenTeamCalendar,
  onSearch,
  onOpenNotifications,
  onUserClick,
}: EmployeeDashboardProps) {
  const { user } = data

  return (
    <AppShell
      sidebar={
        <Sidebar
          items={employeeNavItems}
          footerItems={employeeFooterItems}
          active="dashboard"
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
        title={`${data.greeting}, ${user.firstName}`}
        subtitle={`${data.dateLabel} · ${user.team}`}
        actions={
          <Button iconStart="plus" onClick={onApplyForLeave}>
            Apply for leave
          </Button>
        }
      />

      <QuickActionsBar actions={data.quickActions} />

      {/* Ligne 1 (24:843) : 3 colonnes égales, écart 24, hauteurs étirées. */}
      <div className={styles.row1}>
        <TodayCard {...data.today} onCheckOut={onCheckOut} />
        <LeaveBalanceCard balances={data.leaveBalances} onViewAll={onViewAllBalances} />
        <MyRequestsCard requests={data.requests} nextStep={data.nextStep} onViewAll={onViewAllRequests} />
      </div>

      {/* Ligne 2 (24:898) : 2 colonnes égales, écart 24, hauteurs naturelles (Q2). */}
      <div className={styles.row2}>
        <WhoIsOutCard people={data.peopleOut} onOpenCalendar={onOpenTeamCalendar} />
        <AnnouncementsCard announcements={data.announcements} />
      </div>
    </AppShell>
  )
}
