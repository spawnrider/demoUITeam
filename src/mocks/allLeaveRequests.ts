/* Données mockées de l'écran HR / All leave requests (6:338), sans backend. Date du jour figée au
 * lundi 14 décembre 2026, comme le dashboard (Q13). */
import { hrUser } from '../components/Sidebar/hrNav.ts'
import type {
  AllLeaveRequestsData,
  Department,
  HrLeaveRequest,
} from '../screens/AllLeaveRequests/AllLeaveRequests.tsx'

export const hrDepartments: Department[] = [
  { id: 'design', name: 'Design' },
  { id: 'engineering', name: 'Engineering' },
  { id: 'finance', name: 'Finance' },
  { id: 'operations', name: 'Operations' },
  { id: 'sales', name: 'Sales' },
]

/** Tableau 6:423 : 3 demandes en attente puis une par statut traité. */
export const hrLeaveRequests: HrLeaveRequest[] = [
  {
    id: 'priya-casual-dec-28',
    employee: { name: 'Priya Nair', initials: 'PN', departmentId: 'design', manager: 'Rahul Mehta' },
    type: 'casual',
    start: '2026-12-28',
    end: '2026-12-29',
    days: 2,
    appliedOn: '2026-12-10',
    balanceBefore: 8,
    reason: 'Family function out of town.',
    overlapNote: '1 teammate (Kavya Menon) is also on leave on 29 Dec.',
    status: 'pending',
  },
  {
    id: 'arjun-sick-dec-14',
    employee: { name: 'Arjun Deshmukh', initials: 'AD', departmentId: 'engineering', manager: 'Sanjay Rao' },
    type: 'sick',
    start: '2026-12-14',
    end: '2026-12-14',
    days: 1,
    appliedOn: '2026-12-14',
    balanceBefore: 6,
    reason: 'Fever since last night, seeing a doctor today.',
    status: 'pending',
  },
  {
    id: 'meera-earned-dec-21',
    employee: { name: 'Meera Iyer', initials: 'MI', departmentId: 'finance', manager: 'Deepa Menon' },
    type: 'earned',
    start: '2026-12-21',
    end: '2026-12-23',
    days: 3,
    appliedOn: '2026-12-09',
    balanceBefore: 14,
    reason: 'Year-end trip with family.',
    status: 'pending',
  },
  {
    id: 'rohan-casual-dec-17',
    employee: { name: 'Rohan Kulkarni', initials: 'RK', departmentId: 'sales', manager: 'Amit Verma' },
    type: 'casual',
    start: '2026-12-17',
    end: '2026-12-17',
    days: 1,
    appliedOn: '2026-12-11',
    balanceBefore: 7,
    reason: 'Personal errand.',
    status: 'approved',
  },
  {
    id: 'sneha-earned-jan-04',
    employee: { name: 'Sneha Patil', initials: 'SP', departmentId: 'operations', manager: 'Karan Singh' },
    type: 'earned',
    start: '2027-01-04',
    end: '2027-01-08',
    days: 5,
    appliedOn: '2026-12-01',
    balanceBefore: 12,
    reason: 'Holiday abroad.',
    status: 'rejected',
  },
  {
    id: 'kavya-sick-dec-11',
    employee: { name: 'Kavya Menon', initials: 'KM', departmentId: 'design', manager: 'Rahul Mehta' },
    type: 'sick',
    start: '2026-12-11',
    end: '2026-12-11',
    days: 1,
    appliedOn: '2026-12-10',
    balanceBefore: 5,
    reason: 'Dental appointment.',
    status: 'cancelled',
  },
]

/** Écran 6:338 : la demande de Priya Nair est ouverte dans le panneau. */
export const allLeaveRequests: AllLeaveRequestsData = {
  user: { name: hrUser.name, initials: hrUser.initials, jobTitle: hrUser.role, role: 'HR admin' },
  hasUnreadNotifications: true,
  departments: hrDepartments,
  requests: hrLeaveRequests,
}
