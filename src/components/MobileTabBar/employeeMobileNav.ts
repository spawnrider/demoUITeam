import type { MobileTabBarItem } from './MobileTabBar.tsx'

// Onglets de l'écran mobile Employee (17:560), reliés aux routes de l'app de démo (`src/routes.ts`).
// Home mène au dashboard desktop et Profile à la page non maquettée (Q1) ; icône Profile `user` (Q12).

export type EmployeeMobileSection = 'home' | 'leave' | 'attendance' | 'profile'

export const employeeMobileNavItems: (MobileTabBarItem & { id: EmployeeMobileSection })[] = [
  { id: 'home', icon: 'grid', label: 'Home', href: '#/dashboard' },
  { id: 'leave', icon: 'calendar-check', label: 'Leave', href: '#/leave' },
  { id: 'attendance', icon: 'clock', label: 'Attendance', href: '#/attendance' },
  { id: 'profile', icon: 'user', label: 'Profile', href: '#/profile' },
]
