import { useEffect, useState } from 'react'
import { FoundationsPage } from './foundations/FoundationsPage.tsx'
import { employeeDashboard } from './mocks/dashboard.ts'
import { EmployeeDashboard } from './screens/EmployeeDashboard/EmployeeDashboard.tsx'
import { foundationsHash, storybookUrl } from './appLinks.ts'
import styles from './App.module.css'

// Les cibles de « View all » et « Team calendar » sont hors périmètre (Q10) : liens affichés, sans effet.
const noop = () => {}

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function App() {
  const hash = useHash()

  if (hash === foundationsHash) {
    return (
      <>
        <nav className={styles.demoNav} aria-label="App de démo">
          <a href="#/dashboard">Dashboard employé</a>
          <a href={storybookUrl}>Catalogue des composants (Storybook)</a>
        </nav>
        <FoundationsPage />
      </>
    )
  }

  return (
    <>
      {/* Lien d'évitement : premier arrêt clavier, visible au focus seulement, pour ne pas altérer l'écran 24:735. */}
      <nav className={styles.skipNav} aria-label="App de démo">
        <a href={storybookUrl}>Catalogue des composants (Storybook)</a>
        <a href={foundationsHash}>Fondations (tokens)</a>
      </nav>
      <EmployeeDashboard
        data={employeeDashboard}
        onViewAllBalances={noop}
        onViewAllRequests={noop}
        onOpenTeamCalendar={noop}
      />
    </>
  )
}

export default App
