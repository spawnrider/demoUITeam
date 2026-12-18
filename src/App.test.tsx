import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App.tsx'
import { foundationsHash, storybookUrl } from './appLinks.ts'
import { employeeFrames } from './routes.ts'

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

describe('App', () => {
  afterEach(() => {
    window.location.hash = ''
  })

  it('affiche le dashboard employé par défaut, avec les liens de la maquette', () => {
    render(<App />)
    expect(heading()).toHaveTextContent('Good morning, Priya')
    expect(screen.getAllByRole('button', { name: 'View all' })).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Team calendar' })).toBeInTheDocument()
  })

  it('relie le catalogue Storybook, la page des tokens et les frames Employé dans la barre de démo', () => {
    render(<App />)
    const demo = screen.getByRole('navigation', { name: 'App de démo' })
    expect(within(demo).getByRole('link', { name: 'Catalogue des composants (Storybook)' })).toHaveAttribute('href', storybookUrl)
    expect(within(demo).getByRole('link', { name: 'Fondations (tokens)' })).toHaveAttribute('href', foundationsHash)
    const frames = within(within(demo).getByRole('list', { name: 'Frames Employé' })).getAllByRole('link')
    expect(frames.map((link) => link.getAttribute('href'))).toEqual(employeeFrames.map((frame) => frame.href))
    expect(within(demo).getByRole('link', { name: /Apply for leave — erreur 9:424/ })).toHaveAttribute(
      'href',
      '#/leave/apply?state=error',
    )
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
    ['#/documents', 'Documents', 'Écran non maquetté', 'Documents'],
    ['#/help', 'Help and support', 'Écran non maquetté', 'Help and support'],
    ['#/profile', 'Update profile', 'Écran non maquetté', undefined],
    ['#/hr/calendar', 'Team calendar', 'Écran pas encore intégré', undefined],
  ])('affiche la page non maquettée pour %s (Q1)', (hash, title, state, entry) => {
    render(<App />)
    goTo(hash)
    expect(heading()).toHaveTextContent(title)
    expect(screen.getByRole('heading', { level: 2, name: state })).toBeInTheDocument()
    const current = within(sidebar()).queryAllByRole('link', { current: 'page' })
    expect(current.map((link) => link.textContent)).toEqual(entry ? [entry] : [])
  })

  it('mène « Team calendar » du dashboard vers la page du lot RH pas encore intégré', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Team calendar' }))
    flushHash()
    expect(heading()).toHaveTextContent('Team calendar')
  })

  it('affiche la page des tokens sur #/fondations', () => {
    render(<App />)
    goTo(foundationsHash)
    expect(heading()).toHaveTextContent('Cadence — Fondations')
    expect(screen.getByRole('link', { name: 'Dashboard employé' })).toHaveAttribute('href', '#/dashboard')
  })
})
