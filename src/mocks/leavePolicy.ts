/* Données mockées de l'écran HR / Leave policy settings (10:915), sans backend. */
import { hrUser } from '../components/Sidebar/hrNav.ts'
import type { LeavePolicyData } from '../screens/LeavePolicy/LeavePolicy.tsx'

export const leavePolicy: LeavePolicyData = {
  user: { name: hrUser.name, initials: hrUser.initials, jobTitle: hrUser.role, role: 'HR admin' },
  hasUnreadNotifications: true,
  year: 2026,
  /** Types de congé (10:997), quotas cohérents avec les soldes de l'employée (4:62). */
  leaveTypes: [
    { id: 'casual', name: 'Casual leave', yearlyQuota: 12, carryForwardDays: 3, paid: true, attachmentAfterDays: null, active: true },
    { id: 'sick', name: 'Sick leave', yearlyQuota: 8, carryForwardDays: 0, paid: true, attachmentAfterDays: 2, active: true },
    { id: 'earned', name: 'Earned leave', yearlyQuota: 18, carryForwardDays: 10, paid: true, attachmentAfterDays: null, active: true },
    { id: 'unpaid', name: 'Unpaid leave', yearlyQuota: null, carryForwardDays: 0, paid: false, attachmentAfterDays: null, active: true },
  ],
  /** Jours fériés de l'entreprise (10:1067). */
  holidays: [
    { date: '2026-01-26', name: 'Republic Day' },
    { date: '2026-08-15', name: 'Independence Day' },
    { date: '2026-10-02', name: 'Gandhi Jayanti' },
    { date: '2026-12-25', name: 'Christmas Day' },
  ],
  /** Circuit d'approbation (non dessiné, Q8) : mêmes étapes que la demande 5:168. */
  approvalSteps: [
    { label: 'Submitted by employee', done: true },
    { label: 'Team lead review', done: false },
    { label: 'HR confirmation', done: false },
  ],
}
