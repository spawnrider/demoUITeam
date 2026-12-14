import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LeaveBalanceCard, type LeaveBalance } from './LeaveBalanceCard.tsx'

const balances: LeaveBalance[] = [
  { id: 'casual', label: 'Casual leave', remaining: 8, total: 12 },
  { id: 'sick', label: 'Sick leave', remaining: 5, total: 8 },
]

describe('LeaveBalanceCard', () => {
  it('est une région nommée avec un solde par type de congé', () => {
    render(<LeaveBalanceCard balances={balances} />)
    const region = screen.getByRole('region', { name: 'Leave balance' })
    expect(within(region).getAllByRole('listitem')).toHaveLength(2)
    expect(within(region).getByText('8 of 12 days')).toBeInTheDocument()
  })

  it('remplit la barre avec les jours restants (Q3)', () => {
    render(<LeaveBalanceCard balances={balances} />)
    const bar = screen.getByRole('progressbar', { name: 'Casual leave, remaining' })
    expect(bar).toHaveAttribute('aria-valuenow', '8')
    expect(bar).toHaveAttribute('aria-valuemax', '12')
  })

  it('appelle onViewAll depuis « View all », masqué sans gestionnaire', () => {
    const onViewAll = vi.fn()
    const { rerender } = render(<LeaveBalanceCard balances={balances} onViewAll={onViewAll} />)
    fireEvent.click(screen.getByRole('button', { name: 'View all' }))
    expect(onViewAll).toHaveBeenCalledOnce()

    rerender(<LeaveBalanceCard balances={[]} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
