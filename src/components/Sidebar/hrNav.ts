import type { SidebarItem } from './Sidebar.tsx'

// Entrées de la variante HR (22:881). Seules Employees et Leave ont un écran (Q1) ;
// Leave mène à l'overview RH (Q2). Routes hash (Q3).

export type HrSection = 'dashboard' | 'employees' | 'attendance' | 'leave' | 'payroll' | 'reports' | 'settings'

export const hrNavItems: (SidebarItem & { id: HrSection })[] = [
  { id: 'dashboard', icon: 'grid', label: 'Dashboard', href: '#/hr/dashboard' },
  { id: 'employees', icon: 'users', label: 'Employees', href: '#/hr/employees' },
  { id: 'attendance', icon: 'clock', label: 'Attendance', href: '#/hr/attendance' },
  { id: 'leave', icon: 'calendar-check', label: 'Leave', href: '#/hr/leave' },
  { id: 'payroll', icon: 'wallet', label: 'Payroll', href: '#/hr/payroll' },
  { id: 'reports', icon: 'chart', label: 'Reports', href: '#/hr/reports' },
  { id: 'settings', icon: 'sliders', label: 'Settings', href: '#/hr/settings' },
]

export const hrFooterItems: SidebarItem[] = [
  { id: 'help', icon: 'help', label: 'Help and support', href: '#/hr/help' },
]

/** Profil de la variante HR (22:881). */
export const hrUser = { name: 'Anita Rao', role: 'HR manager', initials: 'AR' }
