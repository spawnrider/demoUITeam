/* Données mockées de l'écran HR / Leave overview (6:76) et de son toast (10:1103), sans backend.
 * Date du jour figée au lundi 14 décembre 2026 (Q13). */
import { hrUser } from '../components/Sidebar/hrNav.ts'
import type {
  LeaveOverviewData,
  LeaveOverviewStat,
  PendingLeaveRequest,
} from '../screens/LeaveOverview/LeaveOverview.tsx'
import { approvedToast } from '../screens/LeaveOverview/approvedToast.ts'
import type { WhoIsOutPerson } from '../components/WhoIsOutCard/WhoIsOutCard.tsx'

/** Stats 6:89 : 4 chiffres clés avec point. */
export const leaveOverviewStats: LeaveOverviewStat[] = [
  { id: 'pending', label: 'Pending approvals', value: 7, caption: '2 waiting more than 3 days', indicator: 'pending' },
  { id: 'on-leave', label: 'On leave today', value: 4, caption: 'Out of 62 employees', indicator: 'approved' },
  { id: 'upcoming', label: 'Upcoming this week', value: 9, caption: 'Across 5 departments', indicator: 'brand' },
  { id: 'rejected', label: 'Rejected this month', value: 2, caption: 'Reason shared with employee', indicator: 'rejected' },
]

/** Demande de Priya Nair, approuvée dans la frame 10:1103. */
const priyaNairRequest: PendingLeaveRequest = {
  id: 'priya-dec-28',
  employee: { name: 'Priya Nair', initials: 'PN', department: 'Design' },
  leaveType: 'Casual',
  dates: '28–29 Dec',
  days: 2,
  // Toast 10:1322 : « Priya Nair was notified about her 28–29 Dec leave ».
  possessive: 'her',
}

/** Pending requests 6:176 : 5 demandes. */
export const pendingRequests: PendingLeaveRequest[] = [
  priyaNairRequest,
  { id: 'arjun-dec-14', employee: { name: 'Arjun Deshmukh', initials: 'AD', department: 'Engineering' }, leaveType: 'Sick', dates: '14 Dec', days: 1 },
  { id: 'meera-dec-21', employee: { name: 'Meera Iyer', initials: 'MI', department: 'Finance' }, leaveType: 'Earned', dates: '21–23 Dec', days: 3 },
  { id: 'rohan-dec-17', employee: { name: 'Rohan Kulkarni', initials: 'RK', department: 'Sales' }, leaveType: 'Casual', dates: '17 Dec', days: 1 },
  { id: 'sneha-jan-04', employee: { name: 'Sneha Patil', initials: 'SP', department: 'Operations' }, leaveType: 'Earned', dates: '04–08 Jan', days: 5 },
]

/** Out today 6:313 : 4 absents. */
export const outToday: WhoIsOutPerson[] = [
  { id: 'vikram', name: 'Vikram Shah', initials: 'VS', leaveType: 'Sick leave', dateLabel: 'back 15 Dec' },
  { id: 'kavya', name: 'Kavya Menon', initials: 'KM', leaveType: 'Casual leave', dateLabel: 'back 14 Dec' },
  { id: 'imran', name: 'Imran Sheikh', initials: 'IS', leaveType: 'Earned leave', dateLabel: 'back 22 Dec' },
  { id: 'neha', name: 'Neha Joshi', initials: 'NJ', leaveType: 'Casual leave', dateLabel: 'back 14 Dec' },
]

/** Écran 6:76. */
export const leaveOverview: LeaveOverviewData = {
  user: { name: hrUser.name, initials: hrUser.initials, jobTitle: hrUser.role, role: 'HR admin' },
  hasUnreadNotifications: true,
  stats: leaveOverviewStats,
  pendingStatId: 'pending',
  requests: pendingRequests,
  outToday,
}

/** Toast 10:1322 de la frame 10:1103 : approbation de la demande de Priya Nair. */
export const requestApprovedToast = approvedToast(priyaNairRequest)
