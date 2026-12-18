/* Données mockées de l'écran My Leave (4:2) et de ses états (9:174, 9:295, 9:541), sans backend. */
import type { LeaveApplication, LeaveBalanceSummary, MyLeaveData } from '../screens/MyLeave/MyLeave.tsx'
import type { UpcomingEvent } from '../components/UpcomingCard/UpcomingCard.tsx'
import type { ToastItem } from '../components/Toast/ToastRegion.tsx'
import { user } from './dashboard.ts'
import { employeeNotifications } from './notifications.ts'

/** Soldes 4:62 : 3 quotas et le congé sans solde (4:87, sans barre). */
export const leaveBalances: LeaveBalanceSummary[] = [
  { id: 'casual', label: 'Casual leave', kind: 'quota', used: 4, total: 12 },
  { id: 'sick', label: 'Sick leave', kind: 'quota', used: 3, total: 8 },
  { id: 'earned', label: 'Earned leave', kind: 'quota', used: 4, total: 18 },
  { id: 'unpaid', label: 'Unpaid leave', kind: 'unlimited', taken: 2 },
]

/** Soldes pleins de l'état vide 9:174 : rien d'utilisé. */
export const unusedLeaveBalances: LeaveBalanceSummary[] = leaveBalances.map((balance) =>
  balance.kind === 'quota' ? { ...balance, used: 0 } : { ...balance, taken: 0 },
)

/** My applications 4:94 : 5 demandes, une par statut et deux approuvées. */
export const leaveApplications: LeaveApplication[] = [
  { id: 'casual-dec-18', leaveType: 'Casual leave', dates: '18–19 Dec 2026', days: 2, appliedOn: '10 Dec 2026', status: 'pending' },
  { id: 'sick-dec-02', leaveType: 'Sick leave', dates: '02 Dec 2026', days: 1, appliedOn: '02 Dec 2026', status: 'approved' },
  { id: 'earned-oct-24', leaveType: 'Earned leave', dates: '24–31 Oct 2026', days: 6, appliedOn: '09 Oct 2026', status: 'approved' },
  { id: 'casual-sep-12', leaveType: 'Casual leave', dates: '12 Sep 2026', days: 1, appliedOn: '10 Sep 2026', status: 'rejected' },
  { id: 'earned-aug-05', leaveType: 'Earned leave', dates: '05–06 Aug 2026', days: 2, appliedOn: '01 Aug 2026', status: 'cancelled' },
]

const companyHolidays: UpcomingEvent[] = [
  { id: 'christmas', day: 25, month: 'Dec', dateLabel: '25 December 2026', title: 'Christmas Day', subtitle: 'Company holiday' },
  { id: 'new-year', day: '01', month: 'Jan', dateLabel: '1 January 2027', title: "New Year's Day", subtitle: 'Company holiday' },
]

/** Upcoming 4:177 : la demande en attente puis 2 jours fériés. */
export const upcomingEvents: UpcomingEvent[] = [
  { id: 'casual-dec-18', day: 18, month: 'Dec', dateLabel: '18 December 2026', title: 'Casual leave · 2 days', subtitle: 'Pending approval' },
  ...companyHolidays,
]

/** Écran 4:2. */
export const myLeave: MyLeaveData = {
  user,
  hasUnreadNotifications: true,
  notifications: employeeNotifications,
  balances: leaveBalances,
  applications: leaveApplications,
  upcoming: upcomingEvents,
}

/** État vide 9:174 : aucune demande, soldes pleins, jours fériés seuls. */
export const myLeaveEmpty: MyLeaveData = {
  ...myLeave,
  balances: unusedLeaveBalances,
  applications: [],
  upcoming: companyHolidays,
}

/** Toast 9:698 affiché après l'envoi d'une demande (E3). */
export const leaveSubmittedToast: ToastItem = {
  id: 'leave-submitted',
  tone: 'success',
  title: 'Leave request submitted',
  description: 'Sent to Rahul Mehta for approval',
}
