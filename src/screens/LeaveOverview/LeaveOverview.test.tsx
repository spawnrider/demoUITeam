import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LeaveOverview } from './LeaveOverview.tsx'
import { leaveOverview, pendingRequests, requestApprovedToast } from '../../mocks/leaveOverview.ts'

const requestsTable = () => within(screen.getByRole('region', { name: 'Pending requests' })).getByRole('table')
const pendingValue = () => within(screen.getByRole('group', { name: 'Pending approvals' })).getByText(/^\d+$/)

describe('LeaveOverview', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('compose la sidebar RH (Leave active), l’en-tête, les chiffres clés et les deux cartes', () => {
    render(<LeaveOverview data={leaveOverview} />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Leave' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByText('HR admin')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1, name: 'Leave overview' })).toBeInTheDocument()
    for (const name of ['Pending approvals', 'On leave today', 'Upcoming this week', 'Rejected this month']) {
      expect(within(main).getByRole('group', { name })).toBeInTheDocument()
    }
    expect(pendingValue()).toHaveTextContent('7')

    // En-tête + 5 demandes, chacune avec Approve et Reject.
    expect(within(requestsTable()).getAllByRole('row')).toHaveLength(6)
    expect(within(requestsTable()).getAllByRole('button', { name: /^Approve / })).toHaveLength(5)
    expect(within(requestsTable()).getAllByRole('button', { name: /^Reject / })).toHaveLength(5)

    const outToday = screen.getByRole('region', { name: 'Out today' })
    expect(within(outToday).getAllByRole('listitem')).toHaveLength(4)
    expect(within(outToday).getByText('Sick leave · back 15 Dec')).toBeInTheDocument()
  })

  it('« Approve » retire la ligne, décrémente le compteur et affiche le toast (Q6)', () => {
    const onApprove = vi.fn()
    render(<LeaveOverview data={leaveOverview} onApprove={onApprove} toastDuration={null} />)

    fireEvent.click(screen.getByRole('button', { name: 'Approve Priya Nair' }))

    expect(onApprove).toHaveBeenCalledWith(pendingRequests[0])
    expect(within(requestsTable()).queryByText('Priya Nair')).not.toBeInTheDocument()
    expect(within(requestsTable()).getAllByRole('row')).toHaveLength(5)
    expect(pendingValue()).toHaveTextContent('6')

    const toasts = screen.getByRole('region', { name: 'Notifications' })
    expect(within(toasts).getByText('Request approved')).toBeInTheDocument()
    expect(within(toasts).getByText('Priya Nair was notified about her 28–29 Dec leave')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Approve Arjun Deshmukh' }))
    expect(pendingValue()).toHaveTextContent('5')
    expect(within(toasts).getByText('Arjun Deshmukh was notified about their 14 Dec leave')).toBeInTheDocument()
  })

  it('ferme le toast automatiquement après 5 s (Q7) ou par ×', () => {
    vi.useFakeTimers()
    render(<LeaveOverview data={leaveOverview} toastDuration={5000} />)
    fireEvent.click(screen.getByRole('button', { name: 'Approve Meera Iyer' }))
    expect(screen.getByText('Request approved')).toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(screen.queryByText('Request approved')).not.toBeInTheDocument()
  })

  it('affiche le toast initial de la frame 10:1103 et le ferme par ×', () => {
    render(<LeaveOverview data={leaveOverview} defaultToasts={[requestApprovedToast]} toastDuration={null} />)
    const toasts = screen.getByRole('region', { name: 'Notifications' })
    expect(within(toasts).getByText('Request approved')).toBeInTheDocument()
    // La maquette garde la demande dans le tableau.
    expect(within(requestsTable()).getAllByRole('row')).toHaveLength(6)

    fireEvent.click(within(toasts).getByRole('button'))
    expect(within(toasts).queryByText('Request approved')).not.toBeInTheDocument()
  })

  it('« Reject » remonte la demande sans la retirer ; Export reste inerte', () => {
    const onReject = vi.fn()
    render(<LeaveOverview data={leaveOverview} onReject={onReject} />)
    fireEvent.click(screen.getByRole('button', { name: 'Reject Rohan Kulkarni' }))
    expect(onReject).toHaveBeenCalledWith(pendingRequests[3])
    expect(within(requestsTable()).getAllByRole('row')).toHaveLength(6)
    expect(pendingValue()).toHaveTextContent('7')

    expect(screen.getByRole('button', { name: 'Export' })).toHaveAttribute('title', 'Non maquetté')
  })

  it('relaie « View all » et « Leave policy »', () => {
    const onViewAll = vi.fn()
    const onOpenLeavePolicy = vi.fn()
    render(<LeaveOverview data={leaveOverview} onViewAll={onViewAll} onOpenLeavePolicy={onOpenLeavePolicy} />)
    fireEvent.click(screen.getByRole('button', { name: 'View all' }))
    fireEvent.click(screen.getByRole('button', { name: 'Leave policy' }))
    expect(onViewAll).toHaveBeenCalledOnce()
    expect(onOpenLeavePolicy).toHaveBeenCalledOnce()
  })
})
