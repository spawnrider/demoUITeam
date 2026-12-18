import { useEffect, useState } from 'react'
import { hrUser } from './components/Sidebar/hrNav.ts'
import { ToastRegion, type ToastItem } from './components/Toast/ToastRegion.tsx'
import { FoundationsPage } from './foundations/FoundationsPage.tsx'
import { allLeaveRequests, hrLeaveRequests } from './mocks/allLeaveRequests.ts'
import { applyForLeave, applyForLeaveInsufficientBalance, leaveTypes } from './mocks/applyForLeave.ts'
import { attendance } from './mocks/attendance.ts'
import { employeeDashboard, user } from './mocks/dashboard.ts'
import { employees } from './mocks/employees.ts'
import { leaveBalances } from './mocks/leaveBalances.ts'
import { leaveOverview, requestApprovedToast } from './mocks/leaveOverview.ts'
import { leavePolicy } from './mocks/leavePolicy.ts'
import { leaveSubmittedToast, myLeave, myLeaveEmpty } from './mocks/myLeave.ts'
import { employeeNotifications, hrNotifications } from './mocks/notifications.ts'
import { payslips } from './mocks/payslips.ts'
import { signIn } from './mocks/signIn.ts'
import { teamCalendar } from './mocks/teamCalendar.ts'
import { AllLeaveRequests } from './screens/AllLeaveRequests/AllLeaveRequests.tsx'
import { ApplyForLeave, type SubmittedLeaveRequest } from './screens/ApplyForLeave/ApplyForLeave.tsx'
import { Attendance } from './screens/Attendance/Attendance.tsx'
import { EmployeeDashboard } from './screens/EmployeeDashboard/EmployeeDashboard.tsx'
import { Employees } from './screens/Employees/Employees.tsx'
import { LeaveBalances } from './screens/LeaveBalances/LeaveBalances.tsx'
import { LeaveOverview } from './screens/LeaveOverview/LeaveOverview.tsx'
import { LeavePolicy } from './screens/LeavePolicy/LeavePolicy.tsx'
import { MobileApplyForLeave } from './screens/MobileApplyForLeave/MobileApplyForLeave.tsx'
import { MobileMyLeave } from './screens/MobileMyLeave/MobileMyLeave.tsx'
import { MyLeave, type LeaveApplication, type MyLeaveProps } from './screens/MyLeave/MyLeave.tsx'
import { NotDesigned } from './screens/NotDesigned/NotDesigned.tsx'
import { Payslips } from './screens/Payslips/Payslips.tsx'
import { SignIn } from './screens/SignIn/SignIn.tsx'
import { TeamCalendar } from './screens/TeamCalendar/TeamCalendar.tsx'
import { foundationsHash, storybookUrl } from './appLinks.ts'
import { frameGroups, parseHash, reviewRequestHref, routes, spaceHome, spaceOf, type Route, type Space, type View } from './routes.ts'
import { formatLeavePeriod } from './formatLeavePeriod.ts'
import styles from './App.module.css'

/** Date du jour figée au lundi 14 décembre 2026 (Q13) : date de dépôt des demandes envoyées. */
const appliedOn = '14 Dec 2026'

/** Sous cette largeur, la coque mobile remplace AppShell pour My Leave et Apply for leave (Q4). */
export const mobileQuery = '(max-width: 767px)'

/** Profil RH des écrans sans maquette, comme celui des écrans RH (22:881). */
const hrProfile = { name: hrUser.name, initials: hrUser.initials, jobTitle: hrUser.role, role: 'HR admin' }

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia?.(query).matches ?? false)
  useEffect(() => {
    const list = window.matchMedia?.(query)
    if (!list) return
    const onChange = () => setMatches(list.matches)
    onChange()
    list.addEventListener('change', onChange)
    return () => list.removeEventListener('change', onChange)
  }, [query])
  return matches
}

const navigate = (hash: string) => {
  window.location.hash = hash
}
const goToApply = () => navigate(routes.applyForLeave)
/** Garde la coque mobile forcée (`?view=mobile`) d'un écran mobile à l'autre. */
const keepMobileView = (hash: string, view?: View) => (view === 'mobile' ? `${hash}?view=mobile` : hash)

/** Frame 9:541 : toast « Leave request submitted » gardé à l'écran jusqu'à sa fermeture par ×. */
function MyLeaveToastPreview(props: Omit<MyLeaveProps, 'toasts' | 'onDismissToast' | 'toastDuration'>) {
  const [toasts, setToasts] = useState([leaveSubmittedToast])
  return <MyLeave {...props} toasts={toasts} onDismissToast={() => setToasts([])} toastDuration={null} />
}

const spaceLabels: Record<Space, string> = { employee: 'Employé', hr: 'RH' }

/** Barre de démo (Q3, hors maquette) : masquée hors focus pour ne pas altérer les écrans. */
function DemoNav({ space }: { space: Space }) {
  return (
    <nav className={styles.skipNav} aria-label="App de démo">
      <ul className={styles.spaces} aria-label="Espace">
        {(Object.keys(spaceHome) as Space[]).map((value) => (
          <li key={value}>
            <a href={spaceHome[value]} aria-current={value === space ? 'true' : undefined}>
              {spaceLabels[value]}
            </a>
          </li>
        ))}
      </ul>
      <a href={storybookUrl}>Catalogue des composants (Storybook)</a>
      <a href={foundationsHash}>Fondations (tokens)</a>
      <div className={styles.frames}>
        {frameGroups.map((group) => (
          <ul key={group.label} aria-label={group.label}>
            {group.frames.map((frame) => (
              <li key={frame.href}>
                <a href={frame.href}>
                  {frame.label} <span className={styles.node}>{frame.node}</span>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </nav>
  )
}

/** Disposition de la page : écrans desktop à largeur minimale (Q4), Sign in et mobile sans contrainte. */
function layoutOf(route: Route, mobile: boolean) {
  if (route.screen === 'sign-in') return styles.fluid
  if (mobile) return 'view' in route && route.view === 'mobile' ? styles.mobileFrame : styles.fluid
  return styles.app
}

function App() {
  const hash = useHash()
  const route = parseHash(hash)
  const narrow = useMediaQuery(mobileQuery)
  // Demandes envoyées depuis « Apply for leave », ajoutées en tête de « My applications » (Q5).
  const [applications, setApplications] = useState<LeaveApplication[]>(myLeave.applications)
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const submitRequest = (request: SubmittedLeaveRequest, returnTo: string = routes.myLeave) => {
    const leaveType = leaveTypes.find((type) => type.id === request.leaveType)
    setApplications((current) => [
      {
        id: `request-${current.length + 1}`,
        leaveType: leaveType?.label ?? request.leaveType,
        dates: formatLeavePeriod(request.startDate, request.endDate),
        days: request.days,
        appliedOn,
        status: 'pending',
      },
      ...current,
    ])
    setToasts([{ ...leaveSubmittedToast, id: `submitted-${Date.now()}` }])
    navigate(returnTo)
  }
  const dismissToast = (id: string) => setToasts((current) => current.filter((toast) => toast.id !== id))

  if (route.screen === 'foundations') {
    return (
      <>
        <nav className={styles.demoNav} aria-label="App de démo">
          <a href={routes.dashboard}>Dashboard employé</a>
          <a href={routes.leaveOverview}>Leave overview RH</a>
          <a href={storybookUrl}>Catalogue des composants (Storybook)</a>
        </nav>
        <FoundationsPage />
      </>
    )
  }

  // My Leave et Apply for leave : coque mobile sous 768px, ou forcée par `?view=` (Q4).
  const hasMobile = route.screen === 'my-leave' || route.screen === 'apply-for-leave'
  const mobile = hasMobile && (route.view === 'mobile' || (route.view !== 'desktop' && narrow))

  return (
    <div className={layoutOf(route, mobile)}>
      <DemoNav space={spaceOf(route)} />
      {/* `key` : chaque adresse repart d'un écran neuf (filtres, saisie, tiroir). */}
      <Screen
        key={hash}
        route={route}
        mobile={mobile}
        applications={applications}
        toasts={toasts}
        onSubmitRequest={submitRequest}
        onDismissToast={dismissToast}
      />
    </div>
  )
}

interface ScreenProps {
  route: Exclude<Route, { screen: 'foundations' }>
  mobile: boolean
  applications: LeaveApplication[]
  toasts: ToastItem[]
  onSubmitRequest: (request: SubmittedLeaveRequest, returnTo?: string) => void
  onDismissToast: (id: string) => void
}

function Screen({ route, mobile, applications, toasts, onSubmitRequest, onDismissToast }: ScreenProps) {
  switch (route.screen) {
    case 'sign-in':
      // Q3 : un e-mail contenant « anita » ouvre l'overview RH, tout autre e-mail le dashboard employé.
      return <SignIn data={signIn} onSignIn={(result) => navigate(spaceHome[result.role])} />
    case 'dashboard':
      return (
        <EmployeeDashboard
          data={employeeDashboard}
          onApplyForLeave={goToApply}
          onViewAllBalances={() => navigate(routes.myLeave)}
          onViewAllRequests={() => navigate(routes.myLeave)}
          onOpenTeamCalendar={() => navigate(routes.teamCalendar)}
        />
      )
    case 'my-leave':
      if (mobile) {
        // 17:484 : 4 demandes ; « View all » ouvre la liste complète de My Leave desktop.
        return (
          <>
            <MobileMyLeave
              data={route.state === 'empty' ? myLeaveEmpty : { ...myLeave, applications }}
              onApplyForLeave={() => navigate(keepMobileView(routes.applyForLeave, route.view))}
              onViewAll={() => navigate(`${routes.myLeave}?view=desktop`)}
            />
            <ToastRegion toasts={toasts} onDismiss={onDismissToast} />
          </>
        )
      }
      // États de la maquette forcés par `?state=` (9:174, 9:295, 9:541, 26:1112).
      if (route.state === 'toast') return <MyLeaveToastPreview data={myLeave} onApplyForLeave={goToApply} />
      return (
        <MyLeave
          data={route.state === 'empty' ? myLeaveEmpty : { ...myLeave, applications }}
          loading={route.state === 'loading'}
          toasts={toasts}
          onDismissToast={onDismissToast}
          defaultNotificationsOpen={route.state === 'notifications'}
          onApplyForLeave={goToApply}
        />
      )
    case 'apply-for-leave': {
      const data = route.state === 'error' ? applyForLeaveInsufficientBalance : applyForLeave
      if (mobile) {
        return (
          <MobileApplyForLeave
            data={data}
            onSubmit={(request) => onSubmitRequest(request, keepMobileView(routes.myLeave, route.view))}
            onBack={() => navigate(keepMobileView(routes.myLeave, route.view))}
          />
        )
      }
      return <ApplyForLeave data={data} onSubmit={(request) => onSubmitRequest(request)} onCancel={() => navigate(routes.myLeave)} />
    }
    case 'attendance':
      return <Attendance data={attendance} />
    case 'payslips':
      return <Payslips data={payslips} />
    case 'leave-overview':
      return (
        <LeaveOverview
          data={{ ...leaveOverview, notifications: hrNotifications }}
          // 10:1103 : toast « Request approved » gardé à l'écran jusqu'à sa fermeture par ×.
          defaultToasts={route.state === 'toast' ? [requestApprovedToast] : undefined}
          toastDuration={route.state === 'toast' ? null : undefined}
          onViewAll={() => navigate(routes.allLeaveRequests)}
          onOpenLeavePolicy={() => navigate(routes.leavePolicy)}
          // Q6 : le refus exige un commentaire, saisi dans le panneau de revue de All leave requests.
          onReject={(request) => {
            const match = hrLeaveRequests.find((item) => item.employee.name === request.employee.name)
            navigate(match ? reviewRequestHref(match.id) : routes.allLeaveRequests)
          }}
        />
      )
    case 'all-leave-requests':
      return (
        <AllLeaveRequests
          data={{ ...allLeaveRequests, notifications: hrNotifications }}
          defaultSelectedId={hrLeaveRequests.some((item) => item.id === route.request) ? route.request : undefined}
        />
      )
    case 'team-calendar':
      return <TeamCalendar data={{ ...teamCalendar, notifications: hrNotifications }} />
    case 'leave-balances':
      return <LeaveBalances data={{ ...leaveBalances, notifications: hrNotifications }} />
    case 'leave-policy':
      return <LeavePolicy data={{ ...leavePolicy, notifications: hrNotifications }} />
    case 'employees':
      return <Employees data={{ ...employees, notifications: hrNotifications }} />
    case 'not-designed':
      return (
        <NotDesigned
          title={route.title}
          active={route.active}
          space={route.space}
          user={route.space === 'hr' ? hrProfile : user}
          hasUnreadNotifications
          notifications={route.space === 'hr' ? hrNotifications : employeeNotifications}
        />
      )
  }
}

export default App
