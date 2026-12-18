/* Routes hash de l'app de démo (Q3) : pas de routeur, l'adresse `#/<chemin>?state=<état>` choisit l'écran. */
import { foundationsHash } from './appLinks.ts'

/** Espace de l'app : navigation Employé (8:2) ou RH (22:881). */
export type Space = 'employee' | 'hr'

/** Entrées de navigation sans maquette (Q1) : page « Écran non maquetté ». */
const notDesignedPages = {
  documents: { title: 'Documents', active: 'documents', space: 'employee' },
  help: { title: 'Help and support', active: 'help', space: 'employee' },
  profile: { title: 'Update profile', active: undefined, space: 'employee' },
  'hr/dashboard': { title: 'Dashboard', active: 'dashboard', space: 'hr' },
  'hr/attendance': { title: 'Attendance', active: 'attendance', space: 'hr' },
  'hr/payroll': { title: 'Payroll', active: 'payroll', space: 'hr' },
  'hr/reports': { title: 'Reports', active: 'reports', space: 'hr' },
  'hr/settings': { title: 'Settings', active: 'settings', space: 'hr' },
  'hr/help': { title: 'Help and support', active: 'help', space: 'hr' },
} as const satisfies Record<string, { title: string; active?: string; space: Space }>

/**
 * Mise en page des écrans qui ont une version mobile (Q4) : selon la largeur de la fenêtre par défaut,
 * forcée par `?view=mobile` (frames mobiles depuis un écran large) ou `?view=desktop`.
 */
export type View = 'mobile' | 'desktop'

export type Route =
  | { screen: 'sign-in' }
  | { screen: 'dashboard' }
  | { screen: 'my-leave'; state?: 'empty' | 'loading' | 'toast' | 'notifications'; view?: View }
  | { screen: 'apply-for-leave'; state?: 'error'; view?: View }
  | { screen: 'attendance' }
  | { screen: 'payslips' }
  | { screen: 'leave-overview'; state?: 'toast' }
  | { screen: 'all-leave-requests'; request?: string }
  | { screen: 'team-calendar' }
  | { screen: 'leave-balances' }
  | { screen: 'leave-policy' }
  | { screen: 'employees' }
  | { screen: 'foundations' }
  | { screen: 'not-designed'; title: string; active?: string; space: Space }

export const routes = {
  signIn: '#/sign-in',
  dashboard: '#/dashboard',
  myLeave: '#/leave',
  applyForLeave: '#/leave/apply',
  attendance: '#/attendance',
  payslips: '#/payslips',
  leaveOverview: '#/hr/leave',
  allLeaveRequests: '#/hr/leave/requests',
  teamCalendar: '#/hr/calendar',
  leaveBalances: '#/hr/leave/balances',
  leavePolicy: '#/hr/leave/policy',
  employees: '#/hr/employees',
  foundations: foundationsHash,
} as const

/** Écran d'accueil de chaque espace : bascule Employé / RH de la barre de démo, et après Sign in (Q3). */
export const spaceHome: Record<Space, string> = {
  employee: routes.dashboard,
  hr: routes.leaveOverview,
}

/** Demande ouverte dans le panneau de revue de All leave requests (Reject depuis l'overview, Q6). */
export const reviewRequestHref = (id: string) => `${routes.allLeaveRequests}?request=${encodeURIComponent(id)}`

const myLeaveStates = ['empty', 'loading', 'toast', 'notifications'] as const
const views = ['mobile', 'desktop'] as const

/** Lit une adresse `#/leave?state=empty`. Adresse vide : dashboard ; adresse inconnue : page non maquettée. */
export function parseHash(hash: string): Route {
  const [rawPath = '', query = ''] = hash.replace(/^#\/?/, '').split('?')
  const path = rawPath.replace(/\/$/, '')
  const params = new URLSearchParams(query)
  const state = params.get('state')
  const view = views.find((value) => value === params.get('view'))

  switch (path) {
    case '':
    case 'dashboard':
      return { screen: 'dashboard' }
    case 'sign-in':
      return { screen: 'sign-in' }
    case 'leave':
      return { screen: 'my-leave', state: myLeaveStates.find((value) => value === state), view }
    case 'leave/apply':
      return { screen: 'apply-for-leave', state: state === 'error' ? 'error' : undefined, view }
    case 'attendance':
      return { screen: 'attendance' }
    case 'payslips':
      return { screen: 'payslips' }
    case 'hr':
    case 'hr/leave':
      return { screen: 'leave-overview', state: state === 'toast' ? 'toast' : undefined }
    case 'hr/leave/requests':
      return { screen: 'all-leave-requests', request: params.get('request') ?? undefined }
    case 'hr/calendar':
      return { screen: 'team-calendar' }
    case 'hr/leave/balances':
      return { screen: 'leave-balances' }
    case 'hr/leave/policy':
      return { screen: 'leave-policy' }
    case 'hr/employees':
      return { screen: 'employees' }
    case 'fondations':
      return { screen: 'foundations' }
  }

  const page = notDesignedPages[path as keyof typeof notDesignedPages]
  if (page) return { screen: 'not-designed', ...page }
  return { screen: 'not-designed', title: 'Page not found', space: path.startsWith('hr/') ? 'hr' : 'employee' }
}

/** Espace de la route : sa navigation, et l'état de la bascule Employé / RH. */
export function spaceOf(route: Route): Space {
  switch (route.screen) {
    case 'leave-overview':
    case 'all-leave-requests':
    case 'team-calendar':
    case 'leave-balances':
    case 'leave-policy':
    case 'employees':
      return 'hr'
    case 'not-designed':
      return route.space
    default:
      return 'employee'
  }
}

export interface Frame {
  label: string
  node: string
  href: string
}

/** Les 19 frames de la page Screens (plus le dashboard déjà livré), listées dans la barre de démo. */
export const frameGroups: { label: string; frames: Frame[] }[] = [
  {
    label: 'Frames Employé',
    frames: [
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
    ],
  },
  {
    label: 'Frames RH',
    frames: [
      { label: 'Leave overview', node: '6:76', href: routes.leaveOverview },
      { label: 'Leave overview — toast', node: '10:1103', href: `${routes.leaveOverview}?state=toast` },
      { label: 'All leave requests', node: '6:338', href: routes.allLeaveRequests },
      { label: 'Team calendar', node: '10:320', href: routes.teamCalendar },
      { label: 'Leave balances', node: '10:545', href: routes.leaveBalances },
      { label: 'Leave policy settings', node: '10:915', href: routes.leavePolicy },
      { label: 'Employees', node: '26:832', href: routes.employees },
    ],
  },
  {
    label: 'Frames Mobile et Auth',
    frames: [
      { label: 'Mobile — My Leave', node: '17:484', href: `${routes.myLeave}?view=mobile` },
      { label: 'Mobile — Apply for leave', node: '17:583', href: `${routes.applyForLeave}?view=mobile` },
      { label: 'Sign in', node: '24:684', href: routes.signIn },
    ],
  },
]
