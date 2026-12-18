/* Routes hash de l'app de démo (Q3) : pas de routeur, l'adresse `#/<chemin>?state=<état>` choisit l'écran. */
import { foundationsHash } from './appLinks.ts'

/** Écrans sans maquette (Q1) ou du lot RH pas encore intégrés : page « Écran non maquetté ». */
const notDesignedPages = {
  documents: { title: 'Documents', active: 'documents', reason: 'not-designed' },
  help: { title: 'Help and support', active: 'help', reason: 'not-designed' },
  profile: { title: 'Update profile', active: undefined, reason: 'not-designed' },
  'hr/calendar': { title: 'Team calendar', active: undefined, reason: 'not-integrated' },
} as const

export type NotDesignedReason = 'not-designed' | 'not-integrated'

export type Route =
  | { screen: 'dashboard' }
  | { screen: 'my-leave'; state?: 'empty' | 'loading' | 'toast' | 'notifications' }
  | { screen: 'apply-for-leave'; state?: 'error' }
  | { screen: 'attendance' }
  | { screen: 'payslips' }
  | { screen: 'foundations' }
  | { screen: 'not-designed'; title: string; active?: string; reason: NotDesignedReason }

export const routes = {
  dashboard: '#/dashboard',
  myLeave: '#/leave',
  applyForLeave: '#/leave/apply',
  attendance: '#/attendance',
  payslips: '#/payslips',
  foundations: foundationsHash,
  teamCalendar: '#/hr/calendar',
} as const

const myLeaveStates = ['empty', 'loading', 'toast', 'notifications'] as const

/** Lit une adresse `#/leave?state=empty`. Adresse vide : dashboard ; adresse inconnue : page non maquettée. */
export function parseHash(hash: string): Route {
  const [rawPath = '', query = ''] = hash.replace(/^#\/?/, '').split('?')
  const path = rawPath.replace(/\/$/, '')
  const state = new URLSearchParams(query).get('state')

  switch (path) {
    case '':
    case 'dashboard':
      return { screen: 'dashboard' }
    case 'leave':
      return { screen: 'my-leave', state: myLeaveStates.find((value) => value === state) }
    case 'leave/apply':
      return { screen: 'apply-for-leave', state: state === 'error' ? 'error' : undefined }
    case 'attendance':
      return { screen: 'attendance' }
    case 'payslips':
      return { screen: 'payslips' }
    case 'fondations':
      return { screen: 'foundations' }
  }

  const page = notDesignedPages[path as keyof typeof notDesignedPages]
  return page
    ? { screen: 'not-designed', ...page }
    : { screen: 'not-designed', title: 'Page not found', reason: 'not-designed' }
}

/** Frames Employé de la maquette, listées dans la barre de démo. */
export const employeeFrames: { label: string; node: string; href: string }[] = [
  { label: 'Dashboard', node: '24:735', href: routes.dashboard },
  { label: 'My Leave', node: '4:2', href: routes.myLeave },
  { label: 'My Leave — état vide', node: '9:174', href: `${routes.myLeave}?state=empty` },
  { label: 'My Leave — chargement', node: '9:295', href: `${routes.myLeave}?state=loading` },
  { label: 'My Leave — toast', node: '9:541', href: `${routes.myLeave}?state=toast` },
  { label: 'Apply for leave', node: '5:44', href: routes.applyForLeave },
  { label: 'Apply for leave — erreur', node: '9:424', href: `${routes.applyForLeave}?state=error` },
  { label: 'Attendance', node: '25:736', href: routes.attendance },
  { label: 'Payslips', node: '25:989', href: routes.payslips },
  { label: 'Notifications', node: '26:1112', href: `${routes.myLeave}?state=notifications` },
]
