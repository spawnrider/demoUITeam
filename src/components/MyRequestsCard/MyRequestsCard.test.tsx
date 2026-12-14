import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MyRequestsCard, type LeaveRequest } from './MyRequestsCard.tsx'

const requests: LeaveRequest[] = [
  { id: 'a', leaveType: 'Casual leave', dateLabel: '18–19 Dec', durationLabel: '2 days', status: 'pending' },
  { id: 'b', leaveType: 'Sick leave', dateLabel: '02 Dec', durationLabel: '1 day', status: 'approved' },
]
const nextStep = 'Next step: Rahul Mehta is reviewing your Casual leave request.'

describe('MyRequestsCard', () => {
  it('est une région nommée avec une ligne par demande et l’étape suivante', () => {
    render(<MyRequestsCard requests={requests} nextStep={nextStep} />)
    const region = screen.getByRole('region', { name: 'My requests' })
    const items = within(region).getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent('Pending')
    expect(items[1]).toHaveTextContent('Approved')
    expect(within(region).getByText(nextStep)).toBeInTheDocument()
  })

  it('appelle onViewAll depuis « View all »', () => {
    const onViewAll = vi.fn()
    render(<MyRequestsCard requests={requests} onViewAll={onViewAll} />)
    fireEvent.click(screen.getByRole('button', { name: 'View all' }))
    expect(onViewAll).toHaveBeenCalledOnce()
  })

  it('masque le lien, la liste et la note quand ils sont absents', () => {
    render(<MyRequestsCard requests={[]} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByText(/Next step/)).not.toBeInTheDocument()
  })
})
