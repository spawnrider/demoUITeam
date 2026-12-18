import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ReviewPanel, type ReviewPanelRequest } from './ReviewPanel.tsx'

const request: ReviewPanelRequest = {
  employee: { name: 'Priya Nair', initials: 'PN', details: 'Design · Reports to Rahul Mehta' },
  leaveType: 'Casual leave',
  dates: '28–29 Dec 2026',
  duration: '2 days',
  appliedOn: '10 Dec 2026',
  balance: '8 days → 6 days',
  reason: 'Family function out of town.',
  overlapNote: '1 teammate (Kavya Menon) is also on leave on 29 Dec.',
}

describe('ReviewPanel', () => {
  it('affiche l’employé, les lignes clé-valeur, le motif et l’alerte', () => {
    render(<ReviewPanel request={request} onApprove={vi.fn()} onReject={vi.fn()} />)
    const panel = screen.getByRole('region', { name: 'Review request' })
    expect(within(panel).getByText('Priya Nair')).toBeInTheDocument()
    expect(within(panel).getByText('Design · Reports to Rahul Mehta')).toBeInTheDocument()
    for (const value of ['Casual leave', '28–29 Dec 2026', '2 days', '10 Dec 2026', '8 days → 6 days']) {
      expect(within(panel).getByText(value)).toBeInTheDocument()
    }
    expect(within(panel).getByText('Family function out of town.')).toBeInTheDocument()
    expect(within(panel).getByText(request.overlapNote!)).toBeInTheDocument()
  })

  it('n’affiche pas d’alerte sans chevauchement', () => {
    render(<ReviewPanel request={{ ...request, overlapNote: undefined }} onApprove={vi.fn()} />)
    expect(screen.queryByText(request.overlapNote!)).toBeNull()
  })

  it('refuse de rejeter sans commentaire, puis rejette avec le commentaire saisi', () => {
    const onReject = vi.fn()
    render(<ReviewPanel request={request} onApprove={vi.fn()} onReject={onReject} />)
    const comment = screen.getByRole('textbox', { name: 'Comment' })

    fireEvent.click(screen.getByRole('button', { name: 'Reject' }))
    expect(onReject).not.toHaveBeenCalled()
    expect(screen.getByText('Add a comment to reject this request.')).toBeInTheDocument()
    expect(comment).toHaveFocus()

    fireEvent.change(comment, { target: { value: '  Team is short-staffed.  ' } })
    expect(screen.queryByText('Add a comment to reject this request.')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Reject' }))
    expect(onReject).toHaveBeenCalledWith('Team is short-staffed.')
  })

  it('approuve sans commentaire obligatoire', () => {
    const onApprove = vi.fn()
    render(<ReviewPanel request={request} onApprove={onApprove} onReject={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'Approve' }))
    expect(onApprove).toHaveBeenCalledWith('')
  })

  it('se ferme par × et passe en lecture seule sans actions', () => {
    const onClose = vi.fn()
    render(<ReviewPanel request={request} onClose={onClose} />)
    expect(screen.queryByRole('textbox')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Approve' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Close review' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
