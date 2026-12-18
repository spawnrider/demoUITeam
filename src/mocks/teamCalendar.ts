/* Données mockées de l'écran HR / Team calendar (10:320), sans backend. Date du jour figée au
 * lundi 14 décembre 2026, comme le dashboard. */
import { hrUser } from '../components/Sidebar/hrNav.ts'
import type { TeamCalendarData } from '../screens/TeamCalendar/TeamCalendar.tsx'

export const teamCalendar: TeamCalendarData = {
  user: { name: hrUser.name, initials: hrUser.initials, jobTitle: hrUser.role, role: 'HR admin' },
  hasUnreadNotifications: true,
  today: '2026-12-14',
  departments: [
    { id: 'design', name: 'Design' },
    { id: 'engineering', name: 'Engineering' },
    { id: 'finance', name: 'Finance' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'people', name: 'People' },
    { id: 'sales', name: 'Sales' },
  ],
  /** Absences de décembre 2026 (10:422), dans l'ordre d'affichage au sein d'une journée. */
  leaves: [
    { id: 'kavya-sick-1', person: 'Kavya M.', departmentId: 'marketing', type: 'sick', start: '2026-12-04', end: '2026-12-04' },
    { id: 'neha-casual', person: 'Neha J.', departmentId: 'engineering', type: 'casual', start: '2026-12-07', end: '2026-12-08' },
    { id: 'vikram-sick', person: 'Vikram S.', departmentId: 'sales', type: 'sick', start: '2026-12-14', end: '2026-12-15' },
    { id: 'kavya-casual', person: 'Kavya M.', departmentId: 'marketing', type: 'casual', start: '2026-12-14', end: '2026-12-14' },
    // Troisième absence du 14, masquée derrière « +1 more » (10:482).
    { id: 'arjun-earned', person: 'Arjun P.', departmentId: 'finance', type: 'earned', start: '2026-12-14', end: '2026-12-14' },
    { id: 'rohan-casual', person: 'Rohan K.', departmentId: 'engineering', type: 'casual', start: '2026-12-17', end: '2026-12-17', pending: true },
    { id: 'meera-earned', person: 'Meera I.', departmentId: 'design', type: 'earned', start: '2026-12-21', end: '2026-12-23', pending: true },
    { id: 'priya-casual', person: 'Priya N.', departmentId: 'design', type: 'casual', start: '2026-12-28', end: '2026-12-29', pending: true },
    { id: 'kavya-sick-2', person: 'Kavya M.', departmentId: 'marketing', type: 'sick', start: '2026-12-29', end: '2026-12-29' },
  ],
  /** Jours fériés affichés (10:539, 10:568). */
  holidays: [
    { date: '2026-12-25', name: 'Christmas Day' },
    { date: '2027-01-01', name: "New Year's Day" },
  ],
}
