import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { EmptyState } from '../../components/EmptyState/EmptyState.tsx'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { employeeFooterItems, employeeNavItems } from '../../components/Sidebar/employeeNav.ts'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import type { DashboardUser } from '../EmployeeDashboard/EmployeeDashboard.tsx'

export interface NotDesignedProps {
  /** Libellé de l'entrée de navigation, repris comme titre de page (Q1). */
  title: string
  /** `not-designed` : aucune frame dans la maquette ; `not-integrated` : frame d'un lot pas encore intégré. */
  reason?: 'not-designed' | 'not-integrated'
  /** Entrée de la sidebar à marquer comme courante. */
  active?: string
  user: DashboardUser
  hasUnreadNotifications: boolean
  notifications?: NotificationData[]
}

const descriptions = {
  'not-designed': "Cet écran ne figure pas dans la maquette : il n'est pas intégré dans l'app de démo.",
  'not-integrated': "Cet écran fait partie d'un lot de la maquette qui n'est pas encore intégré dans l'app de démo.",
}

/**
 * Page « Écran non maquetté » (Q1, hors maquette) : coque Employé, `PageHeader` titré du libellé de
 * l'entrée et `EmptyState`, sans aucun autre élément inventé.
 */
export function NotDesigned({
  title,
  reason = 'not-designed',
  active,
  user,
  hasUnreadNotifications,
  notifications,
}: NotDesignedProps) {
  return (
    <AppShell
      sidebar={
        <Sidebar
          items={employeeNavItems}
          footerItems={employeeFooterItems}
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
        title={reason === 'not-designed' ? 'Écran non maquetté' : 'Écran pas encore intégré'}
        description={descriptions[reason]}
      />
    </AppShell>
  )
}
