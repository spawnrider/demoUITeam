import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AllLeaveRequests } from './AllLeaveRequests.tsx'
import { allLeaveRequests } from '../../mocks/allLeaveRequests.ts'

const table = () => screen.getByRole('table', { name: 'Leave requests' })
const bodyRows = () => within(table()).getAllByRole('row').slice(1)
const rowOf = (name: string) => bodyRows().find((row) => within(row).queryByText(name))!
const panel = () => screen.queryByRole('region', { name: 'Review request' })

describe('AllLeaveRequests', () => {
  it('compose la sidebar (Leave active), l’en-tête, 4 filtres, 6 demandes et le panneau ouvert', () => {
    render(<AllLeaveRequests data={allLeaveRequests} />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Leave' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('heading', { level: 1, name: 'All leave requests' })).toBeInTheDocument()

    for (const name of ['Status', 'Department', 'Leave type', 'Date range']) {
      expect(screen.getByRole('combobox', { name })).toHaveValue('all')
    }
    expect(bodyRows()).toHaveLength(6)
    expect(rowOf('Priya Nair')).toHaveAttribute('aria-current', 'true')
    expect(within(panel()!).getByText('Design · Reports to Rahul Mehta')).toBeInTheDocument()
    expect(within(panel()!).getByText('8 days → 6 days')).toBeInTheDocument()
  })

  it('ouvre la ligne cliquée dans le panneau et ferme le panneau par ×', () => {
    render(<AllLeaveRequests data={allLeaveRequests} />)
    fireEvent.click(rowOf('Meera Iyer'))
    expect(rowOf('Meera Iyer')).toHaveAttribute('aria-current', 'true')
    expect(rowOf('Priya Nair')).not.toHaveAttribute('aria-current')
    expect(within(panel()!).getByText('Finance · Reports to Deepa Menon')).toBeInTheDocument()
    expect(within(panel()!).getByText('21–23 Dec 2026')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Close review' }))
    expect(panel()).toBeNull()
  })

  it('filtre côté client par statut, département, type et mois', () => {
    render(<AllLeaveRequests data={allLeaveRequests} defaultSelectedId={null} />)
    fireEvent.change(screen.getByRole('combobox', { name: 'Status' }), { target: { value: 'pending' } })
    expect(bodyRows()).toHaveLength(3)

    fireEvent.change(screen.getByRole('combobox', { name: 'Leave type' }), { target: { value: 'sick' } })
    expect(bodyRows()).toHaveLength(1)
    expect(within(bodyRows()[0]).getByText('Arjun Deshmukh')).toBeInTheDocument()

    fireEvent.change(screen.getByRole('combobox', { name: 'Department' }), { target: { value: 'design' } })
    expect(screen.queryByRole('table')).toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: 'No matching requests' })).toBeInTheDocument()

    fireEvent.change(screen.getByRole('combobox', { name: 'Status' }), { target: { value: 'all' } })
    fireEvent.change(screen.getByRole('combobox', { name: 'Leave type' }), { target: { value: 'all' } })
    fireEvent.change(screen.getByRole('combobox', { name: 'Department' }), { target: { value: 'all' } })
    fireEvent.change(screen.getByRole('combobox', { name: 'Date range' }), { target: { value: '2027-01' } })
    expect(bodyRows()).toHaveLength(1)
    expect(within(bodyRows()[0]).getByText('Sneha Patil')).toBeInTheDocument()
  })

  it('approuve : la ligne passe en Approved, le panneau en lecture seule et le toast s’affiche', () => {
    const onApprove = vi.fn()
    render(<AllLeaveRequests data={allLeaveRequests} onApprove={onApprove} toastDuration={null} />)
    fireEvent.click(screen.getByRole('button', { name: 'Approve' }))

    expect(onApprove).toHaveBeenCalledWith(expect.objectContaining({ id: 'priya-casual-dec-28' }), '')
    expect(within(rowOf('Priya Nair')).getByText('Approved')).toBeInTheDocument()
    expect(within(panel()!).queryByRole('button', { name: 'Approve' })).toBeNull()
    expect(screen.getByText('Request approved')).toBeInTheDocument()
    expect(screen.getByText('Priya Nair was notified about the 28–29 Dec leave')).toBeInTheDocument()
  })

  it('exige un commentaire pour refuser, puis passe la ligne en Rejected', () => {
    const onReject = vi.fn()
    render(<AllLeaveRequests data={allLeaveRequests} onReject={onReject} />)
    fireEvent.click(screen.getByRole('button', { name: 'Reject' }))
    expect(onReject).not.toHaveBeenCalled()
    expect(within(rowOf('Priya Nair')).getByText('Pending')).toBeInTheDocument()

    fireEvent.change(screen.getByRole('textbox', { name: 'Comment' }), { target: { value: 'Overlaps with Kavya.' } })
    fireEvent.click(screen.getByRole('button', { name: 'Reject' }))
    expect(onReject).toHaveBeenCalledWith(expect.objectContaining({ id: 'priya-casual-dec-28' }), 'Overlaps with Kavya.')
    expect(within(rowOf('Priya Nair')).getByText('Rejected')).toBeInTheDocument()
  })

  it('ouvre une demande déjà traitée en lecture seule', () => {
    render(<AllLeaveRequests data={allLeaveRequests} defaultSelectedId="rohan-casual-dec-17" />)
    expect(within(panel()!).getByText('Sales · Reports to Amit Verma')).toBeInTheDocument()
    expect(within(panel()!).queryByRole('textbox')).toBeNull()
    expect(within(panel()!).queryByRole('button', { name: 'Reject' })).toBeNull()
  })
})
