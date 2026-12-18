import { useState, type MouseEventHandler } from 'react'
import type { ApprovalStep } from '../../components/ApprovalSteps/ApprovalSteps.tsx'
import { AppShell } from '../../components/AppShell/AppShell.tsx'
import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb.tsx'
import { LeaveRequestForm } from '../../components/LeaveRequestForm/LeaveRequestForm.tsx'
import {
  formatDays,
  summarizeLeaveRequest,
  type LeaveRequestDraft,
  type LeaveTypeOption,
} from '../../components/LeaveRequestForm/leaveDays.ts'
import type { NotificationData } from '../../components/NotificationsPanel/NotificationsPanel.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { RequestSummaryCard } from '../../components/RequestSummaryCard/RequestSummaryCard.tsx'
import { Sidebar } from '../../components/Sidebar/Sidebar.tsx'
import { employeeFooterItems, employeeNavItems } from '../../components/Sidebar/employeeNav.ts'
import { TopBar } from '../../components/TopBar/TopBar.tsx'
import type { DashboardUser } from '../EmployeeDashboard/EmployeeDashboard.tsx'
import styles from './ApplyForLeave.module.css'

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface ApplyForLeaveData {
  user: DashboardUser
  hasUnreadNotifications: boolean
  /** Notifications ouvertes depuis la cloche (26:1112, Q2) ; le point non lu en découle alors. */
  notifications?: NotificationData[]
  leaveTypes: LeaveTypeOption[]
  /** Jours fériés ISO exclus du décompte (Q5). */
  holidays: string[]
  /** Circuit d'approbation du résumé (5:168). */
  approvalSteps: ApprovalStep[]
  /** Note de chevauchement du résumé (5:180). */
  overlapNote?: string
  /** Saisie initiale du formulaire. */
  draft: LeaveRequestDraft
}

/** Demande envoyée : saisie et nombre de jours ouvrés retenus. */
export interface SubmittedLeaveRequest extends LeaveRequestDraft {
  days: number
}

export interface ApplyForLeaveProps {
  data: ApplyForLeaveData
  /** Envoi d'une demande valide : l'app revient sur My Leave avec le toast et la demande en Pending (Q5). */
  onSubmit: (request: SubmittedLeaveRequest) => void
  /** « Cancel » : retour sur My Leave (Q5). */
  onCancel: () => void
  onSearch?: (query: string) => void
  onOpenNotifications?: () => void
  onUserClick?: MouseEventHandler<HTMLButtonElement>
}

/**
 * Écran Employee / Apply for leave (5:44) : AppShell, en-tête avec breadcrumb, formulaire (752 px fluide)
 * et résumé (360 px) côte à côte, écart 24. État d'erreur 9:424 dès que le solde après la demande est négatif.
 */
export function ApplyForLeave({ data, onSubmit, onCancel, onSearch, onOpenNotifications, onUserClick }: ApplyForLeaveProps) {
  const { user } = data
  const [draft, setDraft] = useState(data.draft)
  const summary = summarizeLeaveRequest(draft, data.leaveTypes, data.holidays)
  const remaining = summary.leaveType?.remaining
  const noLimit = 'No yearly limit'

  return (
    <AppShell
      leading="auto"
      sidebar={
        <Sidebar
          items={employeeNavItems}
          footerItems={employeeFooterItems}
          active="my-leave"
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
        title="Apply for leave"
        breadcrumb={<Breadcrumb items={[{ label: 'My leave', href: '#/leave' }, { label: 'Apply for leave' }]} />}
      />

      {/* Columns 5:102 : formulaire fluide et résumé de 360 px, alignés en haut, écart 24. */}
      <div className={styles.columns}>
        <LeaveRequestForm
          value={draft}
          onChange={setDraft}
          leaveTypes={data.leaveTypes}
          holidays={data.holidays}
          onSubmit={(value) => onSubmit({ ...value, days: summary.days })}
          onCancel={onCancel}
        />
        <RequestSummaryCard
          leaveType={summary.leaveType?.label ?? ''}
          duration={formatDays(summary.days)}
          balanceNow={remaining === undefined ? noLimit : formatDays(remaining)}
          balanceAfter={summary.balanceAfter === undefined ? noLimit : formatDays(summary.balanceAfter)}
          insufficient={summary.insufficient}
          steps={summary.insufficient ? undefined : data.approvalSteps}
          overlapNote={summary.insufficient ? undefined : data.overlapNote}
        />
      </div>
    </AppShell>
  )
}
