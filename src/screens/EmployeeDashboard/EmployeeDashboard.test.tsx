import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { EmployeeDashboard } from './EmployeeDashboard.tsx'
import { employeeDashboard } from '../../mocks/dashboard.ts'

describe('EmployeeDashboard', () => {
  it('compose la sidebar, la top bar et le contenu de la maquette', () => {
    render(<EmployeeDashboard data={employeeDashboard} />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page')
    // jsdom expose aussi le <header> du PageHeader comme banner : on passe par la recherche de la top bar.
    const topBar = screen.getByRole('search').closest('header')!
    expect(within(topBar).getByText('Employee')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1, name: 'Good morning, Priya' })).toBeInTheDocument()
    expect(within(main).getByText('Monday, 14 December · Product design')).toBeInTheDocument()
    expect(within(main).getByRole('list', { name: 'Quick actions' }).children).toHaveLength(4)
    for (const name of ['Today', 'Leave balance', 'My requests', 'Who is out this week', 'Announcements']) {
      expect(within(main).getByRole('region', { name })).toBeInTheDocument()
    }
  })

  it('affiche les données mockées dans chaque carte', () => {
    render(<EmployeeDashboard data={employeeDashboard} />)
    expect(screen.getByText('09:12')).toBeInTheDocument()
    expect(within(screen.getByRole('region', { name: 'Leave balance' })).getAllByRole('progressbar')).toHaveLength(3)
    expect(within(screen.getByRole('region', { name: 'My requests' })).getByText(employeeDashboard.nextStep!)).toBeInTheDocument()
    expect(within(screen.getByRole('region', { name: 'Who is out this week' })).getAllByRole('listitem')).toHaveLength(3)
    expect(within(screen.getByRole('region', { name: 'Announcements' })).getAllByRole('listitem')).toHaveLength(3)
  })

  it('relaie les actions de l’en-tête et des cartes', () => {
    const onApplyForLeave = vi.fn()
    const onCheckOut = vi.fn()
    const onViewAllRequests = vi.fn()
    render(
      <EmployeeDashboard
        data={employeeDashboard}
        onApplyForLeave={onApplyForLeave}
        onCheckOut={onCheckOut}
        onViewAllRequests={onViewAllRequests}
      />,
    )
    fireEvent.click(within(screen.getByRole('main')).getByRole('button', { name: 'Apply for leave' }))
    fireEvent.click(screen.getByRole('button', { name: 'Check out' }))
    fireEvent.click(within(screen.getByRole('region', { name: 'My requests' })).getByText('View all'))
    expect(onApplyForLeave).toHaveBeenCalledOnce()
    expect(onCheckOut).toHaveBeenCalledOnce()
    expect(onViewAllRequests).toHaveBeenCalledOnce()
  })

  it('masque les liens sans gestionnaire (Q10)', () => {
    render(<EmployeeDashboard data={employeeDashboard} />)
    expect(screen.queryByText('View all')).not.toBeInTheDocument()
    expect(screen.queryByText('Team calendar')).not.toBeInTheDocument()
  })
})
