import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { WhoIsOutCard, type WhoIsOutPerson } from './WhoIsOutCard.tsx'

const people: WhoIsOutPerson[] = [
  { id: 'vs', name: 'Vikram Shah', initials: 'VS', leaveType: 'Sick leave', dateLabel: '14–15 Dec' },
  { id: 'km', name: 'Kavya Menon', initials: 'KM', leaveType: 'Casual leave', dateLabel: '14 Dec' },
]

describe('WhoIsOutCard', () => {
  it('est une région nommée par son titre, avec une ligne par personne', () => {
    render(<WhoIsOutCard people={people} />)
    const region = screen.getByRole('region', { name: 'Who is out this week' })
    expect(within(region).getByRole('heading', { level: 2 })).toHaveTextContent('Who is out this week')
    expect(within(region).getAllByRole('listitem')).toHaveLength(2)
    expect(within(region).getByText('Casual leave · 14 Dec')).toBeInTheDocument()
  })

  it('appelle onOpenCalendar depuis « Team calendar »', () => {
    const onOpenCalendar = vi.fn()
    render(<WhoIsOutCard people={people} onOpenCalendar={onOpenCalendar} />)
    fireEvent.click(screen.getByRole('button', { name: 'Team calendar' }))
    expect(onOpenCalendar).toHaveBeenCalledOnce()
  })

  it('masque le lien sans onOpenCalendar et la liste sans personne', () => {
    render(<WhoIsOutCard people={[]} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
