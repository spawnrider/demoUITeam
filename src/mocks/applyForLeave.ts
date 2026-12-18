/* Données mockées de l'écran Apply for leave (5:44) et de son état d'erreur (9:424), sans backend. */
import type { LeaveRequestDraft, LeaveTypeOption } from '../components/LeaveRequestForm/leaveDays.ts'
import type { ApprovalStep } from '../components/ApprovalSteps/ApprovalSteps.tsx'
import type { ApplyForLeaveData } from '../screens/ApplyForLeave/ApplyForLeave.tsx'
import { user } from './dashboard.ts'
import { employeeNotifications } from './notifications.ts'

/** Types de congé et soldes, cohérents avec « Leave balance » du dashboard (24:857). Unpaid : sans limite (Q5). */
export const leaveTypes: LeaveTypeOption[] = [
  { id: 'casual', label: 'Casual leave', remaining: 8 },
  { id: 'sick', label: 'Sick leave', remaining: 5 },
  { id: 'earned', label: 'Earned leave', remaining: 14 },
  { id: 'unpaid', label: 'Unpaid leave' },
]

/** Jours fériés de l'entreprise : 25 déc. (annonce 24:921) et 1er janv., d'où 9 jours ouvrés du 28 déc. au 8 janv. (9:424). */
export const companyHolidays: string[] = ['2026-12-25', '2027-01-01']

/** Circuit d'approbation 5:168 : la demande est soumise par l'employée. */
export const approvalSteps: ApprovalStep[] = [
  { label: 'Submitted by you', done: true },
  { label: 'Team lead review', done: false },
  { label: 'HR confirmation', done: false },
]

/** Saisie de la maquette 5:44 : Casual leave, 28–29 déc. 2026, 2 jours ouvrés. */
export const leaveRequestDraft: LeaveRequestDraft = {
  leaveType: 'casual',
  startDate: '2026-12-28',
  endDate: '2026-12-29',
  halfDay: false,
  reason: 'Family function out of town.',
}

/** Saisie de l'état d'erreur 9:424 : fin au 8 janv. 2027, 9 jours ouvrés pour 8 restants. */
export const insufficientBalanceDraft: LeaveRequestDraft = { ...leaveRequestDraft, endDate: '2027-01-08' }

export const applyForLeave: ApplyForLeaveData = {
  user,
  hasUnreadNotifications: true,
  notifications: employeeNotifications,
  leaveTypes,
  holidays: companyHolidays,
  approvalSteps,
  overlapNote: 'No teammates are on leave on these dates.',
  draft: leaveRequestDraft,
}

export const applyForLeaveInsufficientBalance: ApplyForLeaveData = { ...applyForLeave, draft: insufficientBalanceDraft }
