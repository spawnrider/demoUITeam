import { useId, useState, type MouseEventHandler } from 'react'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { Card } from '../../components/Card/Card.tsx'
import { CardHeader } from '../../components/Card/CardHeader.tsx'
import { DataTable, type DataTableColumn } from '../../components/DataTable/DataTable.tsx'
import type { DotTone } from '../../components/Dot/Dot.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { PersonCell } from '../../components/PersonCell/PersonCell.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { hrFooterItems, hrNavItems } from '../../components/Sidebar/hrNav.ts'
import { StatCard } from '../../components/StatCard/StatCard.tsx'
import { TextLink } from '../../components/TextLink/TextLink.tsx'
import { ToastRegion, type ToastItem } from '../../components/Toast/ToastRegion.tsx'
import { useToasts } from '../../components/Toast/useToasts.ts'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import { WhoIsOutCard, type WhoIsOutPerson } from '../../components/WhoIsOutCard/WhoIsOutCard.tsx'
import { approvedToast } from './approvedToast.ts'
import styles from './LeaveOverview.module.css'

/** Utilisateur RH connecté (sidebar 6:77, top bar). */
export interface HrUser {
  name: string
  initials: string
  /** Intitulé de poste du profil de la sidebar (« HR manager »). */
  jobTitle: string
  /** Libellé de la pastille de rôle de la top bar (« HR admin »). */
  role: string
}

/** Chiffre clé (6:90 à 6:114) : carte de statistique avec point. */
export interface LeaveOverviewStat {
  id: string
  label: string
  value: number
  caption: string
  indicator: DotTone
}

/** Demande en attente, ligne de « Pending requests » (6:188). */
export interface PendingLeaveRequest {
  id: string
  employee: { name: string; initials: string; department: string }
  /** Type court (« Casual »). */
  leaveType: string
  /** Période déjà formatée (« 28–29 Dec »). */
  dates: string
  days: number
  /** Possessif du texte du toast (« her 28–29 Dec leave ») ; « their » par défaut. */
  possessive?: string
}

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface LeaveOverviewData {
  user: HrUser
  hasUnreadNotifications: boolean
  /** Notifications RH du tiroir de la cloche (Q2) ; sans elles, la cloche ne fait que signaler. */
  notifications?: NotificationData[]
  stats: LeaveOverviewStat[]
  /** Identifiant de la statistique « Pending approvals », décrémentée à chaque approbation (Q6). */
  pendingStatId?: string
  requests: PendingLeaveRequest[]
  outToday: WhoIsOutPerson[]
}

export interface LeaveOverviewProps {
  data: LeaveOverviewData
  /** Toasts affichés au premier rendu (10:1103 : « Request approved »). */
  defaultToasts?: Omit<ToastItem, 'id'>[]
  /** Délai de fermeture automatique des toasts (Q7 : 5 s) ; `null` pour les garder affichés. */
  toastDuration?: number | null
  /** Appelé après l'approbation d'une demande (ligne retirée, compteur et toast mis à jour). */
  onApprove?: (request: PendingLeaveRequest) => void
  /** « Reject » : le refus exige un commentaire (Q6), saisi dans le panneau de revue (6:543). */
  onReject?: (request: PendingLeaveRequest) => void
  /** « View all » (6:179) : All leave requests (Q2). */
  onViewAll?: MouseEventHandler<HTMLElement>
  /** « Leave policy » (6:87) : Leave policy settings (Q2). */
  onOpenLeavePolicy?: MouseEventHandler<HTMLButtonElement>
  /** « Export » (6:84) : sans écran (Q8). */
  onExport?: MouseEventHandler<HTMLButtonElement>
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

/**
 * Écran HR / Leave overview (6:76) : chiffres clés, demandes en attente avec Approve / Reject,
 * absents du jour. État : toast « approuvé » (10:1103). Par défaut (Q6), la demande approuvée
 * quitte la liste et le compteur « Pending approvals » diminue.
 */
export function LeaveOverview({
  data,
  defaultToasts,
  toastDuration,
  onApprove,
  onReject,
  onViewAll,
  onOpenLeavePolicy,
  onExport,
  onSearch,
  onOpenNotifications,
  onUserClick,
}: LeaveOverviewProps) {
  const { user, pendingStatId = 'pending' } = data
  const requestsTitleId = useId()
  const [approvedIds, setApprovedIds] = useState<string[]>([])
  const { toasts, show, dismiss } = useToasts()
  const [initialToasts, setInitialToasts] = useState<ToastItem[]>(() =>
    (defaultToasts ?? []).map((toast, index) => ({ ...toast, id: `initial-${index}` })),
  )

  const requests = data.requests.filter((request) => !approvedIds.includes(request.id))

  const approve = (request: PendingLeaveRequest) => {
    setApprovedIds((current) => [...current, request.id])
    show(approvedToast(request))
    onApprove?.(request)
  }

  // Largeurs des cellules 6:181 à 6:186 (190, 90, 110 et 44 px, écart 12, padding 20) sur un
  // tableau de 750 px à 1440, en proportions ; Actions prend la place restante.
  const columns: DataTableColumn<PendingLeaveRequest>[] = [
    {
      key: 'employee',
      header: 'Employee',
      width: '29.6%',
      render: (row) => (
        <PersonCell
          size="sm"
          name={row.employee.name}
          initials={row.employee.initials}
          secondary={row.employee.department}
        />
      ),
    },
    { key: 'leaveType', header: 'Leave type', width: '13.6%', emphasis: 'primary' },
    { key: 'dates', header: 'Dates', width: '16.27%' },
    { key: 'days', header: 'Days', width: '7.47%' },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className={styles.actions}>
          <Button
            size="sm"
            iconStart="check"
            aria-label={`Approve ${row.employee.name}`}
            onClick={() => approve(row)}
          >
            Approve
          </Button>
          <Button
            size="sm"
            variant="secondary"
            iconStart="x"
            aria-label={`Reject ${row.employee.name}`}
            onClick={() => onReject?.(row)}
            title={onReject ? undefined : 'Non maquetté'}
          >
            Reject
          </Button>
        </div>
      ),
    },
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
        title="Leave overview"
        subtitle="Review requests and see who is out"
        actions={
          <>
            <Button
              variant="secondary"
              iconStart="download"
              onClick={onExport}
              title={onExport ? undefined : 'Non maquetté'}
            >
              Export
            </Button>
            <Button variant="secondary" onClick={onOpenLeavePolicy}>
              Leave policy
            </Button>
          </>
        }
      />

      {/* Stats 6:89 : 4 colonnes égales, écart 16. */}
      <div className={styles.stats}>
        {data.stats.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.id === pendingStatId ? Math.max(0, stat.value - approvedIds.length) : stat.value}
            caption={stat.caption}
            indicator={stat.indicator}
            className={styles.stat}
          />
        ))}
      </div>

      {/* Lower 6:175 : « Pending requests » fluide, « Out today » 360, écart 24. */}
      <div className={styles.lower}>
        <Card variant="flush" aria-labelledby={requestsTitleId}>
          <CardHeader
            title="Pending requests"
            titleId={requestsTitleId}
            action={
              <TextLink weight="semibold" onClick={onViewAll}>
                View all
              </TextLink>
            }
          />
          <DataTable
            caption="Pending requests"
            columns={columns}
            rows={requests}
            getRowId={(row) => row.id}
          />
        </Card>
        <WhoIsOutCard title="Out today" people={data.outToday} className={styles.outToday} />
      </div>

      <ToastRegion
        toasts={[...initialToasts, ...toasts]}
        onDismiss={(id) => {
          setInitialToasts((current) => current.filter((toast) => toast.id !== id))
          dismiss(id)
        }}
        duration={toastDuration}
      />
    </AppShell>
  )
}
