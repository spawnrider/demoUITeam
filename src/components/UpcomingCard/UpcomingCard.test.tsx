import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { UpcomingCard } from './UpcomingCard.tsx'
import { upcomingEvents } from '../../mocks/myLeave.ts'

describe('UpcomingCard', () => {
  it('liste les événements sous le titre', () => {
    render(<UpcomingCard events={upcomingEvents} />)
    const card = screen.getByRole('region', { name: 'Upcoming' })
    const items = within(card).getAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(within(items[0]).getByText('Casual leave · 2 days')).toBeInTheDocument()
    expect(within(items[0]).getByRole('img', { name: '18 December 2026' })).toBeInTheDocument()
  })

  it('accepte un autre titre et un pied', () => {
    render(<UpcomingCard title="Company holidays 2026" events={upcomingEvents} footer={<button>Add holiday</button>} />)
    const card = screen.getByRole('region', { name: 'Company holidays 2026' })
    expect(within(card).getByRole('button', { name: 'Add holiday' })).toBeInTheDocument()
  })

  it('remplace les événements par des squelettes pendant le chargement', () => {
    render(<UpcomingCard events={upcomingEvents} loading />)
    const card = screen.getByRole('region', { name: 'Upcoming' })
    expect(card).toHaveAttribute('aria-busy', 'true')
    expect(within(card).queryByText('Christmas Day')).toBeNull()
    expect(within(card).queryAllByRole('listitem')).toHaveLength(0)
  })
})
