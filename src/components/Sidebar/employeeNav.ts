import type { SidebarItem } from './Sidebar.tsx'

// Entrées de la variante Employee (22:700), reliées aux routes de l'app de démo (`src/routes.ts`).

export type EmployeeSection = 'dashboard' | 'my-leave' | 'attendance' | 'payslips' | 'documents'

export const employeeNavItems: (SidebarItem & { id: EmployeeSection })[] = [
  { id: 'dashboard', icon: 'grid', label: 'Dashboard', href: '#/dashboard' },
  { id: 'my-leave', icon: 'calendar', label: 'My Leave', href: '#/leave' },
  { id: 'attendance', icon: 'clock', label: 'Attendance', href: '#/attendance' },
  { id: 'payslips', icon: 'wallet', label: 'Payslips', href: '#/payslips' },
  { id: 'documents', icon: 'file', label: 'Documents', href: '#/documents' },
]

export const employeeFooterItems: SidebarItem[] = [
  { id: 'help', icon: 'help', label: 'Help and support', href: '#/help' },
]
