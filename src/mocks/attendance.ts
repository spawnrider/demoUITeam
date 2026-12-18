/* Données mockées de l'écran Attendance (25:736), sans backend. Date figée au 14 décembre 2026 (Q13). */
import { user } from './dashboard.ts'
import type { AttendanceData } from '../screens/Attendance/Attendance.tsx'
import { employeeNotifications } from './notifications.ts'

export const attendance: AttendanceData = {
  user,
  hasUnreadNotifications: true,
  notifications: employeeNotifications,
  month: '2026-12',
  months: [
    { value: '2026-12', label: 'December 2026' },
    { value: '2026-11', label: 'November 2026' },
    { value: '2026-10', label: 'October 2026' },
  ],
  summary: '10 working days so far this month',
  /* Stats 25:819 : point approved, pending, accent, brand. */
  stats: [
    { id: 'present', label: 'Present', value: '9 days', caption: 'Includes today', indicator: 'approved' },
    { id: 'late', label: 'Late arrivals', value: '1', caption: 'After 09:30', indicator: 'pending' },
    { id: 'leave', label: 'On leave', value: '1 day', caption: 'Sick leave, 04 Dec', indicator: 'accent' },
    { id: 'average', label: 'Average hours', value: '8h 55m', caption: 'Target is 8h per day', indicator: 'brand' },
  ],
  timeZoneNote: 'Times are in IST',
  /* Daily log 25:845 : 9 lignes, du plus récent au plus ancien. */
  log: [
    { date: 'Mon, 14 Dec', checkIn: '09:12', checkOut: '—', hours: '—', status: 'in-progress' },
    { date: 'Fri, 11 Dec', checkIn: '09:04', checkOut: '18:10', hours: '9h 06m', status: 'present' },
    { date: 'Thu, 10 Dec', checkIn: '09:31', checkOut: '18:02', hours: '8h 31m', status: 'late' },
    { date: 'Wed, 09 Dec', checkIn: '09:00', checkOut: '17:58', hours: '8h 58m', status: 'present' },
    { date: 'Tue, 08 Dec', checkIn: '09:08', checkOut: '18:15', hours: '9h 07m', status: 'present' },
    { date: 'Mon, 07 Dec', checkIn: '09:02', checkOut: '17:45', hours: '8h 43m', status: 'present' },
    { date: 'Fri, 04 Dec', checkIn: '—', checkOut: '—', hours: '—', status: 'on-leave' },
    { date: 'Thu, 03 Dec', checkIn: '09:10', checkOut: '18:00', hours: '8h 50m', status: 'present' },
    { date: 'Wed, 02 Dec', checkIn: '09:05', checkOut: '18:05', hours: '9h 00m', status: 'present' },
  ],
  /* Hours this week 25:965 : semaine du 7 au 11 décembre, jeudi en retard. */
  week: {
    label: '7–11 Dec · 44h 24m total',
    max: 700,
    days: [
      { label: 'Mon', minutes: 523 },
      { label: 'Tue', minutes: 547 },
      { label: 'Wed', minutes: 538 },
      { label: 'Thu', minutes: 511, late: true },
      { label: 'Fri', minutes: 546 },
    ],
    note: 'You are on track. Your average this month is 8h 55m.',
  },
}
