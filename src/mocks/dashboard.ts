/* Données mockées du Dashboard employé (24:735), sans backend. */
import type { QuickActionItem } from '../components/QuickActionsBar/QuickActionsBar.tsx'
import type { WhoIsOutPerson } from '../components/WhoIsOutCard/WhoIsOutCard.tsx'
import type { Announcement } from '../components/AnnouncementsCard/AnnouncementsCard.tsx'

/** Quick actions (24:812). */
export const quickActions: QuickActionItem[] = [
  { id: 'apply', icon: 'plus', title: 'Apply for leave', description: 'Plan time off', href: '#apply' },
  { id: 'attendance', icon: 'clock', title: 'Regularise attendance', description: 'Fix a missed punch', href: '#attendance' },
  { id: 'payslip', icon: 'download', title: 'Download payslip', description: 'November 2026', href: '#payslip' },
  { id: 'profile', icon: 'user', title: 'Update profile', description: 'Contact and bank details', href: '#profile' },
]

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
