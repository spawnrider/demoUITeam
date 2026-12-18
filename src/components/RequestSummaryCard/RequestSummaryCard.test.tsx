import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RequestSummaryCard } from './RequestSummaryCard.tsx'
import { approvalSteps } from '../../mocks/applyForLeave.ts'

const base = { leaveType: 'Casual leave', duration: '2 days', balanceNow: '8 days', balanceAfter: '6 days' }

describe('RequestSummaryCard', () => {
  it('affiche les lignes, le circuit et la note (5:152)', () => {
    render(<RequestSummaryCard {...base} steps={approvalSteps} overlapNote="No teammates are on leave on these dates." />)
    const card = screen.getByRole('region', { name: 'Request summary' })
    expect(within(card).getAllByRole('term').map((term) => term.textContent)).toEqual([
      'Leave type',
      'Duration',
      'Balance now',
      'Balance after',
    ])
    expect(within(card).getByRole('heading', { name: 'Approval flow' })).toBeInTheDocument()
    expect(within(card).getByRole('list', { name: 'Approval flow' }).children).toHaveLength(3)
    expect(within(card).getByRole('status')).toHaveTextContent('No teammates are on leave on these dates.')
  })

  it('masque circuit et note sans données (9:526)', () => {
    render(<RequestSummaryCard {...base} balanceAfter={'−1 day'} insufficient />)
    const card = screen.getByRole('region', { name: 'Request summary' })
    expect(within(card).queryByRole('heading', { name: 'Approval flow' })).not.toBeInTheDocument()
    expect(within(card).queryByRole('status')).not.toBeInTheDocument()
    expect(within(card).getByText('−1 day').closest('[data-tone]')).toHaveAttribute('data-tone', 'danger')
  })
})
