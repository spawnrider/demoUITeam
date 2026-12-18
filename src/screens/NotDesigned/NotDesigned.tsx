import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { EmptyState } from '../../components/EmptyState/EmptyState.tsx'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { employeeFooterItems, employeeNavItems } from '../../components/Sidebar/employeeNav.ts'
import { hrFooterItems, hrNavItems } from '../../components/Sidebar/hrNav.ts'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import type { DashboardUser } from '../EmployeeDashboard/EmployeeDashboard.tsx'

export interface NotDesignedProps {
  /** Libellé de l'entrée de navigation, repris comme titre de page (Q1). */
  title: string
  /** Entrée de la sidebar à marquer comme courante. */
  active?: string
  /** Navigation de la sidebar : Employé (8:2) ou RH (22:881). */
  space?: 'employee' | 'hr'
  /** Profil de la sidebar et pastille de rôle de la top bar (Employé ou RH). */
  user: Pick<DashboardUser, 'name' | 'initials' | 'jobTitle' | 'role'>
  hasUnreadNotifications: boolean
  notifications?: NotificationData[]
}

/**
 * Page « Écran non maquetté » (Q1, hors maquette) : coque Employé ou RH, `PageHeader` titré du libellé de
 * l'entrée et `EmptyState`, sans aucun autre élément inventé.
 */
export function NotDesigned({
  title,
  active,
  space = 'employee',
  user,
  hasUnreadNotifications,
  notifications,
}: NotDesignedProps) {
  return (
    <AppShell
      sidebar={
        <Sidebar
          items={space === 'hr' ? hrNavItems : employeeNavItems}
          footerItems={space === 'hr' ? hrFooterItems : employeeFooterItems}
          active={active}
          user={{ name: user.name, role: user.jobTitle, initials: user.initials }}
        />
      }
      topbar={
        <TopBar
          role={user.role}
          user={{ name: user.name, initials: user.initials }}
          hasUnread={hasUnreadNotifications}
          notifications={notifications}
        />
      }
    >
      <PageHeader title={title} />
      <EmptyState
        icon="file"
        headingLevel={2}
        title="Écran non maquetté"
        description="Cet écran ne figure pas dans la maquette : il n'est pas intégré dans l'app de démo."
      />
    </AppShell>
  )
}
