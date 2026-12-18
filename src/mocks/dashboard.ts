/* Données mockées du Dashboard employé (24:735), sans backend. */
import type { QuickActionItem } from '../components/QuickActionsBar/QuickActionsBar.tsx'
import type { WhoIsOutPerson } from '../components/WhoIsOutCard/WhoIsOutCard.tsx'
import type { Announcement } from '../components/AnnouncementsCard/AnnouncementsCard.tsx'
import type { TodayCardProps } from '../components/TodayCard/TodayCard.tsx'
import type { LeaveBalance } from '../components/LeaveBalanceCard/LeaveBalanceCard.tsx'
import type { LeaveRequest } from '../components/MyRequestsCard/MyRequestsCard.tsx'
import type { DashboardUser, EmployeeDashboardData } from '../screens/EmployeeDashboard/EmployeeDashboard.tsx'
import { employeeNotifications } from './notifications.ts'

/** Utilisateur connecté (sidebar 0:726, top bar 24:799, en-tête 24:804). */
export const user: DashboardUser = {
  name: 'Priya Nair',
  firstName: 'Priya',
  initials: 'PN',
  jobTitle: 'Product designer',
  team: 'Product design',
  role: 'Employee',
}

/** Quick actions (24:812). */
export const quickActions: QuickActionItem[] = [
  { id: 'apply', icon: 'plus', title: 'Apply for leave', description: 'Plan time off', href: '#/leave/apply' },
  { id: 'attendance', icon: 'clock', title: 'Regularise attendance', description: 'Fix a missed punch', href: '#/attendance' },
  { id: 'payslip', icon: 'download', title: 'Download payslip', description: 'November 2026', href: '#/payslips' },
  { id: 'profile', icon: 'user', title: 'Update profile', description: 'Contact and bank details', href: '#/profile' },
]

/** Today (24:844) : pointé à 09:12, 3h 05m sur 8h. */
export const today: Omit<TodayCardProps, 'onCheckOut'> = {
  checkInTime: '09:12',
  workedMinutes: 185,
  targetMinutes: 480,
  punctuality: 'on-time',
}

/** Leave balance (24:857). */
export const leaveBalances: LeaveBalance[] = [
  { id: 'casual', label: 'Casual leave', remaining: 8, total: 12 },
  { id: 'sick', label: 'Sick leave', remaining: 5, total: 8 },
  { id: 'earned', label: 'Earned leave', remaining: 14, total: 18 },
]

/** My requests (24:879). */
export const myRequests: LeaveRequest[] = [
  { id: 'casual-dec-18', leaveType: 'Casual leave', dateLabel: '18–19 Dec', durationLabel: '2 days', status: 'pending' },
  { id: 'sick-dec-02', leaveType: 'Sick leave', dateLabel: '02 Dec', durationLabel: '1 day', status: 'approved' },
]

export const nextStep = 'Next step: Rahul Mehta is reviewing your Casual leave request.'

/** Who is out this week (24:899). */
export const peopleOut: WhoIsOutPerson[] = [
  { id: 'vs', name: 'Vikram Shah', initials: 'VS', leaveType: 'Sick leave', dateLabel: '14–15 Dec' },
  { id: 'km', name: 'Kavya Menon', initials: 'KM', leaveType: 'Casual leave', dateLabel: '14 Dec' },
  { id: 'is', name: 'Imran Sheikh', initials: 'IS', leaveType: 'Earned leave', dateLabel: '16–18 Dec' },
]

/** Announcements (24:921). */
export const announcements: Announcement[] = [
  { id: 'office-closed', title: 'Office closed on Friday, 25 Dec', postedOn: '10 Dec', author: 'HR' },
  { id: 'appraisal', title: 'Year-end appraisal forms are open', postedOn: '7 Dec', author: 'HR' },
  { id: 'carry-forward', title: 'Earned leave carry-forward is now up to 10 days', postedOn: '1 Dec', author: 'HR' },
]

/** Écran complet (24:735). Date et salutation figées comme dans la maquette (Q9). */
export const employeeDashboard: EmployeeDashboardData = {
  user,
  greeting: 'Good morning',
  dateLabel: 'Monday, 14 December',
  hasUnreadNotifications: true,
  notifications: employeeNotifications,
  quickActions,
  today,
  leaveBalances,
  requests: myRequests,
  nextStep,
  peopleOut,
  announcements,
}
