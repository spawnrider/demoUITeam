import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App, { mobileQuery } from './App.tsx'
import { foundationsHash, storybookUrl } from './appLinks.ts'
import { hrSignInEmail } from './mocks/signIn.ts'
import { frameGroups } from './routes.ts'

/** Change l'adresse comme le ferait un lien, puis notifie l'app. */
function goTo(hash: string) {
  act(() => {
    window.location.hash = hash
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
}

/** Les gestionnaires de l'app écrivent `location.hash` ; jsdom émet `hashchange` de façon asynchrone. */
function flushHash() {
  act(() => {
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
}

const heading = () => screen.getByRole('heading', { level: 1 })
const sidebar = () => screen.getByRole('navigation', { name: 'Main navigation' })

/** Simule une fenêtre étroite (sous 768px) : jsdom n'implémente pas `matchMedia`. */
function mockNarrowViewport() {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query === mobileQuery,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

describe('App', () => {
  afterEach(() => {
    window.location.hash = ''
    vi.unstubAllGlobals()
  })

  it('affiche le dashboard employé par défaut, avec les liens de la maquette', () => {
    render(<App />)
    expect(heading()).toHaveTextContent('Good morning, Priya')
    expect(screen.getAllByRole('button', { name: 'View all' })).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Team calendar' })).toBeInTheDocument()
  })

  it('relie le catalogue Storybook, la page des tokens et les 19 frames dans la barre de démo', () => {
    render(<App />)
    const demo = screen.getByRole('navigation', { name: 'App de démo' })
    expect(within(demo).getByRole('link', { name: 'Catalogue des composants (Storybook)' })).toHaveAttribute('href', storybookUrl)
    expect(within(demo).getByRole('link', { name: 'Fondations (tokens)' })).toHaveAttribute('href', foundationsHash)
    for (const group of frameGroups) {
      const frames = within(within(demo).getByRole('list', { name: group.label })).getAllByRole('link')
      expect(frames.map((link) => link.getAttribute('href'))).toEqual(group.frames.map((frame) => frame.href))
    }
    expect(within(demo).getByRole('link', { name: /Apply for leave — erreur 9:424/ })).toHaveAttribute(
      'href',
      '#/leave/apply?state=error',
    )
    expect(within(demo).getByRole('link', { name: /Leave balances 10:545/ })).toHaveAttribute('href', '#/hr/leave/balances')
    expect(within(demo).getByRole('link', { name: /Mobile — My Leave 17:484/ })).toHaveAttribute('href', '#/leave?view=mobile')
  })

  it('bascule entre les espaces Employé et RH depuis la barre de démo', () => {
    render(<App />)
    const spaces = () => within(screen.getByRole('list', { name: 'Espace' }))
    expect(spaces().getByRole('link', { name: 'Employé' })).toHaveAttribute('aria-current', 'true')
    expect(spaces().getByRole('link', { name: 'RH' })).toHaveAttribute('href', '#/hr/leave')

    goTo('#/hr/leave')
    expect(heading()).toHaveTextContent('Leave overview')
    expect(spaces().getByRole('link', { name: 'RH' })).toHaveAttribute('aria-current', 'true')
    expect(spaces().getByRole('link', { name: 'Employé' })).toHaveAttribute('href', '#/dashboard')
  })

  it.each([
    ['#/dashboard', 'Good morning, Priya', 'Dashboard'],
    ['#/leave', 'My leave', 'My Leave'],
    ['#/leave/apply', 'Apply for leave', 'My Leave'],
    ['#/attendance', 'Attendance', 'Attendance'],
    ['#/payslips', 'Payslips', 'Payslips'],
  ])('affiche l’écran de %s et marque son entrée dans la sidebar', (hash, title, entry) => {
    render(<App />)
    goTo(hash)
    expect(heading()).toHaveTextContent(title)
    expect(within(sidebar()).getByRole('link', { name: entry })).toHaveAttribute('aria-current', 'page')
  })

  it('relie chaque entrée de la sidebar à sa route', () => {
    render(<App />)
    const links = within(sidebar()).getAllByRole('link')
    expect(links.map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Dashboard', '#/dashboard'],
      ['My Leave', '#/leave'],
      ['Attendance', '#/attendance'],
      ['Payslips', '#/payslips'],
      ['Documents', '#/documents'],
      ['Help and support', '#/help'],
    ])
  })

  it('relie les actions rapides du dashboard aux écrans', () => {
    render(<App />)
    const actions = screen.getByRole('list', { name: 'Quick actions' })
    expect(within(actions).getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '#/leave/apply',
      '#/attendance',
      '#/payslips',
      '#/profile',
    ])
  })

  it('navigue Dashboard → My Leave → Apply for leave → My Leave', () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: 'View all' })[1])
    flushHash()
    expect(heading()).toHaveTextContent('My leave')

    fireEvent.click(screen.getByRole('button', { name: 'Apply for leave' }))
    flushHash()
    expect(heading()).toHaveTextContent('Apply for leave')
    expect(screen.getByRole('link', { name: 'My leave' })).toHaveAttribute('href', '#/leave')

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    flushHash()
    expect(heading()).toHaveTextContent('My leave')
  })

  it('ouvre Apply for leave depuis le bouton du dashboard', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Apply for leave' }))
    flushHash()
    expect(heading()).toHaveTextContent('Apply for leave')
  })

  it('revient sur My Leave avec le toast et la demande en Pending après l’envoi (Q5)', () => {
    render(<App />)
    goTo('#/leave/apply')
    fireEvent.click(screen.getByRole('button', { name: 'Submit request' }))
    flushHash()

    expect(heading()).toHaveTextContent('My leave')
    expect(within(screen.getByRole('region', { name: 'Notifications' })).getByText('Leave request submitted')).toBeInTheDocument()
    const rows = within(screen.getByRole('region', { name: 'My applications' })).getAllByRole('row')
    expect(rows).toHaveLength(7)
    expect(within(rows[1]).getAllByRole('cell').map((cell) => cell.textContent)).toEqual([
      'Casual leave',
      '28–29 Dec 2026',
      '2',
      '14 Dec 2026',
      'Pending',
    ])
  })

  it('affiche les états de My Leave et de Apply for leave forcés par ?state=', () => {
    render(<App />)
    goTo('#/leave?state=empty')
    expect(screen.getByRole('heading', { name: 'No applications yet' })).toBeInTheDocument()

    goTo('#/leave?state=loading')
    expect(screen.getByRole('region', { name: 'My applications' })).toHaveAttribute('aria-busy', 'true')

    goTo('#/leave?state=toast')
    const toasts = screen.getByRole('region', { name: 'Notifications' })
    expect(within(toasts).getByText('Leave request submitted')).toBeInTheDocument()
    fireEvent.click(within(toasts).getByRole('button', { name: 'Dismiss notification' }))
    expect(within(toasts).queryByText('Leave request submitted')).not.toBeInTheDocument()

    goTo('#/leave/apply?state=error')
    expect(screen.getByRole('button', { name: 'Submit request' })).toBeDisabled()
  })

  it('ouvre les notifications depuis la cloche de chaque écran Employé, et dès l’arrivée sur ?state=notifications', () => {
    render(<App />)
    for (const hash of ['#/dashboard', '#/leave', '#/leave/apply', '#/attendance', '#/payslips']) {
      goTo(hash)
      fireEvent.click(screen.getByRole('button', { name: 'Notifications, unread' }))
      expect(screen.getByRole('dialog', { name: 'Notifications' })).toBeInTheDocument()
    }

    goTo('#/leave?state=notifications')
    expect(screen.getByRole('dialog', { name: 'Notifications' })).toBeInTheDocument()
  })

  it.each([
    ['#/documents', 'Documents', 'Documents', 'Priya Nair'],
    ['#/help', 'Help and support', 'Help and support', 'Priya Nair'],
    ['#/profile', 'Update profile', undefined, 'Priya Nair'],
    ['#/hr/dashboard', 'Dashboard', 'Dashboard', 'Anita Rao'],
    ['#/hr/attendance', 'Attendance', 'Attendance', 'Anita Rao'],
    ['#/hr/payroll', 'Payroll', 'Payroll', 'Anita Rao'],
    ['#/hr/reports', 'Reports', 'Reports', 'Anita Rao'],
    ['#/hr/settings', 'Settings', 'Settings', 'Anita Rao'],
    ['#/hr/help', 'Help and support', 'Help and support', 'Anita Rao'],
  ])('affiche la page non maquettée pour %s (Q1)', (hash, title, entry, profile) => {
    render(<App />)
    goTo(hash)
    expect(heading()).toHaveTextContent(title)
    expect(screen.getByRole('heading', { level: 2, name: 'Écran non maquetté' })).toBeInTheDocument()
    const current = within(sidebar()).queryAllByRole('link', { current: 'page' })
    expect(current.map((link) => link.textContent)).toEqual(entry ? [entry] : [])
    expect(screen.getAllByText(profile).length).toBeGreaterThan(0)
  })

  it('relie chaque entrée de la sidebar RH à sa route (Q1, Q2)', () => {
    render(<App />)
    goTo('#/hr/leave')
    const links = within(sidebar()).getAllByRole('link')
    expect(links.map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Dashboard', '#/hr/dashboard'],
      ['Employees', '#/hr/employees'],
      ['Attendance', '#/hr/attendance'],
      ['Leave', '#/hr/leave'],
      ['Payroll', '#/hr/payroll'],
      ['Reports', '#/hr/reports'],
      ['Settings', '#/hr/settings'],
      ['Help and support', '#/hr/help'],
    ])
  })

  it.each([
    ['#/hr/leave', 'Leave overview', 'Leave'],
    ['#/hr/leave/requests', 'All leave requests', 'Leave'],
    ['#/hr/calendar', 'Team calendar', 'Leave'],
    ['#/hr/leave/balances', 'Leave balances', 'Leave'],
    ['#/hr/leave/policy', 'Leave policy', 'Leave'],
    ['#/hr/employees', 'Employees', 'Employees'],
  ])('affiche l’écran RH de %s, marque son entrée et ouvre les notifications RH (Q2)', (hash, title, entry) => {
    render(<App />)
    goTo(hash)
    expect(heading()).toHaveTextContent(title)
    expect(within(sidebar()).getByRole('link', { name: entry })).toHaveAttribute('aria-current', 'page')
    fireEvent.click(screen.getByRole('button', { name: 'Notifications, unread' }))
    expect(within(screen.getByRole('dialog', { name: 'Notifications' })).getAllByText('Priya Nair requested Casual leave for 28–29 Dec.')[0]).toBeVisible()
  })

  it('mène « Team calendar » du dashboard vers le calendrier d’équipe (Q2)', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Team calendar' }))
    flushHash()
    expect(heading()).toHaveTextContent('Team calendar')
  })

  it('relie l’overview RH à All leave requests et à Leave policy (Q2)', () => {
    render(<App />)
    goTo('#/hr/leave')
    fireEvent.click(screen.getByRole('button', { name: 'Leave policy' }))
    flushHash()
    expect(heading()).toHaveTextContent('Leave policy')

    goTo('#/hr/leave')
    fireEvent.click(screen.getByRole('button', { name: 'View all' }))
    flushHash()
    expect(heading()).toHaveTextContent('All leave requests')
  })

  it('ouvre la demande refusée dans le panneau de revue de All leave requests (Q6)', () => {
    render(<App />)
    goTo('#/hr/leave')
    fireEvent.click(screen.getByRole('button', { name: 'Reject Meera Iyer' }))
    flushHash()
    expect(window.location.hash).toBe('#/hr/leave/requests?request=meera-earned-dec-21')
    expect(heading()).toHaveTextContent('All leave requests')
    expect(within(screen.getByRole('region', { name: 'Review request' })).getByText('Finance · Reports to Deepa Menon')).toBeInTheDocument()
  })

  it('affiche le toast « Request approved » de l’overview forcé par ?state=toast', () => {
    render(<App />)
    goTo('#/hr/leave?state=toast')
    expect(within(screen.getByRole('region', { name: 'Notifications' })).getByText('Request approved')).toBeInTheDocument()
  })

  it('mène Sign in au dashboard employé, ou à l’overview RH pour un e-mail « anita » (Q3)', () => {
    render(<App />)
    goTo('#/sign-in')
    expect(heading()).toHaveTextContent('Welcome back')
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))
    flushHash()
    expect(heading()).toHaveTextContent('Good morning, Priya')

    goTo('#/sign-in')
    fireEvent.change(screen.getByRole('textbox', { name: 'Work email' }), { target: { value: hrSignInEmail } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))
    flushHash()
    expect(heading()).toHaveTextContent('Leave overview')
  })

  it('remplace AppShell par la coque mobile pour My Leave et Apply for leave sous 768px (Q4)', () => {
    mockNarrowViewport()
    render(<App />)
    goTo('#/leave')
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument()
    expect(within(sidebar()).getByRole('link', { name: 'Leave' })).toHaveAttribute('aria-current', 'page')
    expect(within(sidebar()).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#/dashboard')

    fireEvent.click(screen.getByRole('button', { name: 'Apply for leave' }))
    flushHash()
    expect(heading()).toHaveTextContent('Apply for leave')
    expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Submit request' }))
    flushHash()

    expect(window.location.hash).toBe('#/leave')
    expect(within(screen.getByRole('region', { name: 'Notifications' })).getByText('Leave request submitted')).toBeInTheDocument()

    // « View all » : liste complète de My Leave en mise en page desktop.
    fireEvent.click(screen.getByRole('button', { name: 'View all' }))
    flushHash()
    expect(screen.getByRole('region', { name: 'My applications' })).toBeInTheDocument()
    expect(within(sidebar()).getByRole('link', { name: 'My Leave' })).toHaveAttribute('aria-current', 'page')
  })

  it('garde la mise en page desktop sous 768px pour les autres écrans (Q4)', () => {
    mockNarrowViewport()
    render(<App />)
    goTo('#/attendance')
    expect(within(sidebar()).getByRole('link', { name: 'Attendance' })).toHaveAttribute('aria-current', 'page')
    expect(within(sidebar()).getByRole('link', { name: 'Payslips' })).toBeInTheDocument()
  })

  it('force la coque mobile avec ?view=mobile sur un écran large, d’un écran mobile à l’autre', () => {
    render(<App />)
    goTo('#/leave?view=mobile')
    expect(within(sidebar()).getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '#/profile')
    fireEvent.click(screen.getByRole('button', { name: 'Apply for leave' }))
    flushHash()
    expect(window.location.hash).toBe('#/leave/apply?view=mobile')
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    flushHash()
    expect(window.location.hash).toBe('#/leave?view=mobile')
  })

  it('affiche la page des tokens sur #/fondations', () => {
    render(<App />)
    goTo(foundationsHash)
    expect(heading()).toHaveTextContent('Cadence — Fondations')
    expect(screen.getByRole('link', { name: 'Dashboard employé' })).toHaveAttribute('href', '#/dashboard')
  })
})
