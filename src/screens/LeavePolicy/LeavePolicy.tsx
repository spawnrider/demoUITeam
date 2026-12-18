import { useId, useState, type MouseEventHandler } from 'react'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { ApprovalSteps, type ApprovalStep } from '../../components/ApprovalSteps/ApprovalSteps.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { Card } from '../../components/Card/Card.tsx'
import { CardHeader } from '../../components/Card/CardHeader.tsx'
import { DataTable, type DataTableColumn } from '../../components/DataTable/DataTable.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { hrFooterItems, hrNavItems } from '../../components/Sidebar/hrNav.ts'
import { Switch } from '../../components/Switch/Switch.tsx'
import { TabPanel } from '../../components/Tabs/TabPanel.tsx'
import { Tabs } from '../../components/Tabs/Tabs.tsx'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import { UpcomingCard, type UpcomingEvent } from '../../components/UpcomingCard/UpcomingCard.tsx'
import styles from './LeavePolicy.module.css'

/** Utilisateur RH connecté (sidebar 22:881, top bar « HR admin »). */
export interface HrUser {
  name: string
  initials: string
  /** Intitulé de poste du profil de la sidebar (« HR manager »). */
  jobTitle: string
  /** Libellé de la pastille de rôle de la top bar (« HR admin »). */
  role: string
}

/** Politique d'un type de congé (ligne de 10:997). */
export interface LeaveTypePolicy {
  id: string
  name: string
  /** Quota annuel en jours ; `null` : sans limite (« No limit »). */
  yearlyQuota: number | null
  /** Jours reportables sur l'année suivante ; 0 : aucun report (« None »). */
  carryForwardDays: number
  paid: boolean
  /** Justificatif exigé au-delà de N jours ; `null` : jamais (« Not required »). */
  attachmentAfterDays: number | null
  active: boolean
}

export interface CompanyHoliday {
  /** Date ISO (`AAAA-MM-JJ`). */
  date: string
  name: string
}

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface LeavePolicyData {
  user: HrUser
  hasUnreadNotifications: boolean
  /** Notifications RH du tiroir de la cloche (Q2) ; sans elles, la cloche ne fait que signaler. */
  notifications?: NotificationData[]
  /** Année des jours fériés affichés (« Company holidays 2026 »). */
  year: number
  leaveTypes: LeaveTypePolicy[]
  holidays: CompanyHoliday[]
  /** Étapes du circuit d'approbation (onglet *Approval flow*, non dessiné : Q8). */
  approvalSteps: ApprovalStep[]
}

export type LeavePolicyTab = 'leave-types' | 'holidays' | 'approval-flow'

export interface LeavePolicyProps {
  data: LeavePolicyData
  /** Onglet affiché au premier rendu (*Leave types* sur la maquette). */
  initialTab?: LeavePolicyTab
  /** Bascule d'un type de congé (l'état vit dans l'écran). */
  onToggleLeaveType?: (id: string, active: boolean) => void
  /** Boutons sans écran : inertes sans gestionnaire (Q8, titre « Non maquetté »). */
  onAddLeaveType?: MouseEventHandler<HTMLButtonElement>
  onAddHoliday?: MouseEventHandler<HTMLButtonElement>
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

const NOT_DESIGNED = 'Non maquetté'

const TABS: { id: LeavePolicyTab; label: string }[] = [
  { id: 'leave-types', label: 'Leave types' },
  { id: 'holidays', label: 'Holidays' },
  { id: 'approval-flow', label: 'Approval flow' },
]

const days = (count: number) => `${count} ${count === 1 ? 'day' : 'days'}`

const monthShort = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' })
const dateLong = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** Jour fériés → lignes d'EventItem : jour sur 2 chiffres (« 02 OCT », 10:1086). */
const toEvent = (holiday: CompanyHoliday): UpcomingEvent => {
  const date = new Date(`${holiday.date}T00:00:00Z`)
  return {
    id: holiday.date,
    day: holiday.date.slice(8, 10),
    month: monthShort.format(date),
    dateLabel: dateLong.format(date),
    title: holiday.name,
    subtitle: 'Company holiday',
  }
}

/**
 * Écran HR / Leave policy settings (10:915) : en-tête, onglets, tableau des types de congé avec
 * interrupteur *Active*, carte des jours fériés. Seul l'onglet *Leave types* est dessiné : *Holidays*
 * reprend la carte en pleine largeur, *Approval flow* les étapes du circuit (Q8).
 */
export function LeavePolicy({
  data,
  initialTab = 'leave-types',
  onToggleLeaveType,
  onAddLeaveType,
  onAddHoliday,
  onSearch,
  onOpenNotifications,
  onUserClick,
}: LeavePolicyProps) {
  const { user } = data
  const idPrefix = useId()
  const flowTitleId = useId()
  const [tab, setTab] = useState<LeavePolicyTab>(initialTab)
  const [active, setActive] = useState(() => new Map(data.leaveTypes.map((type) => [type.id, type.active])))

  const toggle = (id: string, value: boolean) => {
    setActive((current) => new Map(current).set(id, value))
    onToggleLeaveType?.(id, value)
  }

  // Cellules Figma de 10:1004 (150, 90, 110, 70, 120 + écart 12, padding 20) rapportées au tableau
  // de 750 px à 1440 px (carte de 752 moins ses bordures), en proportions pour tenir dans la carte dès 1280 px.
  const columns: DataTableColumn<LeaveTypePolicy>[] = [
    { key: 'name', header: 'Leave type', width: '24.27%', emphasis: 'primary' },
    {
      key: 'quota',
      header: 'Yearly quota',
      width: '13.6%',
      render: (type) => (type.yearlyQuota === null ? 'No limit' : days(type.yearlyQuota)),
    },
    {
      key: 'carryForward',
      header: 'Carry forward',
      width: '16.27%',
      render: (type) => (type.carryForwardDays > 0 ? `Up to ${days(type.carryForwardDays)}` : 'None'),
    },
    { key: 'pay', header: 'Pay', width: '10.93%', render: (type) => (type.paid ? 'Paid' : 'Unpaid') },
    {
      key: 'attachment',
      header: 'Attachment',
      width: '17.6%',
      render: (type) =>
        type.attachmentAfterDays === null ? 'Not required' : `After ${days(type.attachmentAfterDays)}`,
    },
    {
      key: 'active',
      header: 'Active',
      render: (type) => (
        <Switch
          label={`${type.name} active`}
          checked={active.get(type.id) ?? false}
          onChange={(value) => toggle(type.id, value)}
        />
      ),
    },
  ]

  const holidaysCard = (
    <UpcomingCard
      title={`Company holidays ${data.year}`}
      size="sm"
      events={data.holidays.map(toEvent)}
      footer={
        <Button
          variant="secondary"
          iconStart="plus"
          fullWidth
          onClick={onAddHoliday}
          title={onAddHoliday ? undefined : NOT_DESIGNED}
        >
          Add holiday
        </Button>
      }
    />
  )

  return (
    <AppShell
      // 10:915 est dessiné en interligne automatique d'Inter (titre 24/29, texte 14/17, bouton 37).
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
        title="Leave policy"
        subtitle="Set leave types, yearly quotas and company holidays"
        actions={
          <Button iconStart="plus" onClick={onAddLeaveType} title={onAddLeaveType ? undefined : NOT_DESIGNED}>
            Add leave type
          </Button>
        }
      />

      <Tabs items={TABS} value={tab} onChange={(id) => setTab(id as LeavePolicyTab)} label="Leave policy" idPrefix={idPrefix} />

      {/* Les panneaux masqués restent dans le DOM (aria-controls) ; seul le contenu actif est rendu. */}
      <TabPanel idPrefix={idPrefix} id="leave-types" value={tab} className={styles.columns}>
        {tab === 'leave-types' && (
          <>
            <Card variant="flush">
              <DataTable
                caption="Leave types"
                columns={columns}
                rows={data.leaveTypes}
                getRowId={(type) => type.id}
              />
            </Card>
            {holidaysCard}
          </>
        )}
      </TabPanel>

      <TabPanel idPrefix={idPrefix} id="holidays" value={tab}>
        {tab === 'holidays' && holidaysCard}
      </TabPanel>

      <TabPanel idPrefix={idPrefix} id="approval-flow" value={tab}>
        {tab === 'approval-flow' && (
          <Card variant="spacious" aria-labelledby={flowTitleId}>
            <CardHeader title="Approval flow" titleId={flowTitleId} />
            <ApprovalSteps steps={data.approvalSteps} label="Approval flow" />
          </Card>
        )}
      </TabPanel>
    </AppShell>
  )
}
