import { useEffect, useState } from 'react'
import type { ToastItem } from './components/Toast/ToastRegion.tsx'
import { FoundationsPage } from './foundations/FoundationsPage.tsx'
import { applyForLeave, applyForLeaveInsufficientBalance, leaveTypes } from './mocks/applyForLeave.ts'
import { attendance } from './mocks/attendance.ts'
import { employeeDashboard, user } from './mocks/dashboard.ts'
import { leaveSubmittedToast, myLeave, myLeaveEmpty } from './mocks/myLeave.ts'
import { employeeNotifications } from './mocks/notifications.ts'
import { payslips } from './mocks/payslips.ts'
import { ApplyForLeave, type SubmittedLeaveRequest } from './screens/ApplyForLeave/ApplyForLeave.tsx'
import { Attendance } from './screens/Attendance/Attendance.tsx'
import { EmployeeDashboard } from './screens/EmployeeDashboard/EmployeeDashboard.tsx'
import { MyLeave, type LeaveApplication, type MyLeaveProps } from './screens/MyLeave/MyLeave.tsx'
import { NotDesigned } from './screens/NotDesigned/NotDesigned.tsx'
import { Payslips } from './screens/Payslips/Payslips.tsx'
import { foundationsHash, storybookUrl } from './appLinks.ts'
import { employeeFrames, parseHash, routes, type Route } from './routes.ts'
import { formatLeavePeriod } from './formatLeavePeriod.ts'
import styles from './App.module.css'

/** Date du jour figée au lundi 14 décembre 2026 (Q13) : date de dépôt des demandes envoyées. */
const appliedOn = '14 Dec 2026'

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

const navigate = (hash: string) => {
  window.location.hash = hash
}
const goToApply = () => navigate(routes.applyForLeave)

/** Frame 9:541 : toast « Leave request submitted » gardé à l'écran jusqu'à sa fermeture par ×. */
function MyLeaveToastPreview(props: Omit<MyLeaveProps, 'toasts' | 'onDismissToast' | 'toastDuration'>) {
  const [toasts, setToasts] = useState([leaveSubmittedToast])
  return <MyLeave {...props} toasts={toasts} onDismissToast={() => setToasts([])} toastDuration={null} />
}

/** Barre de démo (Q3, hors maquette) : masquée hors focus pour ne pas altérer les écrans. */
function DemoNav() {
  return (
    <nav className={styles.skipNav} aria-label="App de démo">
      <a href={storybookUrl}>Catalogue des composants (Storybook)</a>
      <a href={foundationsHash}>Fondations (tokens)</a>
      <ul aria-label="Frames Employé">
        {employeeFrames.map((frame) => (
          <li key={frame.href}>
            <a href={frame.href}>
              {frame.label} <span className={styles.node}>{frame.node}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function App() {
  const hash = useHash()
  const route = parseHash(hash)
  // Demandes envoyées depuis « Apply for leave », ajoutées en tête de « My applications » (Q5).
  const [applications, setApplications] = useState<LeaveApplication[]>(myLeave.applications)
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const submitRequest = (request: SubmittedLeaveRequest) => {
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
    navigate(routes.myLeave)
  }
  const dismissToast = (id: string) => setToasts((current) => current.filter((toast) => toast.id !== id))

  if (route.screen === 'foundations') {
    return (
      <>
        <nav className={styles.demoNav} aria-label="App de démo">
          <a href={routes.dashboard}>Dashboard employé</a>
          <a href={storybookUrl}>Catalogue des composants (Storybook)</a>
        </nav>
        <FoundationsPage />
      </>
    )
  }

  return (
    <div className={styles.app}>
      <DemoNav />
      {/* `key` : chaque adresse repart d'un écran neuf (filtres, saisie, tiroir). */}
      <Screen
        key={hash}
        route={route}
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
  applications: LeaveApplication[]
  toasts: ToastItem[]
  onSubmitRequest: (request: SubmittedLeaveRequest) => void
  onDismissToast: (id: string) => void
}

function Screen({ route, applications, toasts, onSubmitRequest, onDismissToast }: ScreenProps) {
  switch (route.screen) {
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
    case 'apply-for-leave':
      return (
        <ApplyForLeave
          data={route.state === 'error' ? applyForLeaveInsufficientBalance : applyForLeave}
          onSubmit={onSubmitRequest}
          onCancel={() => navigate(routes.myLeave)}
        />
      )
    case 'attendance':
      return <Attendance data={attendance} />
    case 'payslips':
      return <Payslips data={payslips} />
    case 'not-designed':
      return (
        <NotDesigned
          title={route.title}
          reason={route.reason}
          active={route.active}
          user={user}
          hasUnreadNotifications
          notifications={employeeNotifications}
        />
      )
  }
}

export default App
