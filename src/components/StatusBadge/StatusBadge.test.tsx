import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { StatusBadge } from './StatusBadge.tsx'
import { leaveStatuses } from './statuses.ts'

describe('StatusBadge', () => {
  it('couvre les 4 variantes du COMPONENT_SET 1:35', () => {
    expect(leaveStatuses).toEqual(['pending', 'approved', 'rejected', 'cancelled'])
  })

  it.each([
    ['pending', 'Pending'],
    ['approved', 'Approved'],
    ['rejected', 'Rejected'],
    ['cancelled', 'Cancelled'],
  ] as const)('affiche le statut %s avec son libellé', (status, label) => {
    const { container } = render(<StatusBadge status={status} />)
    expect(screen.getByText(label)).toBeInTheDocument()
    expect(container.firstElementChild).toHaveAttribute('data-status', status)
  })

  it('accepte un libellé traduit', () => {
    render(<StatusBadge status="approved" label="Approuvée" />)
    expect(screen.getByText('Approuvée')).toBeInTheDocument()
  })

  it('masque le point coloré aux technologies d’assistance', () => {
    const { container } = render(<StatusBadge status="pending" />)
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument()
    expect(container.firstElementChild).toHaveTextContent(/^Pending$/)
  })
})
