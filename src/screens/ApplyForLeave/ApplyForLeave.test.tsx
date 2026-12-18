import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ApplyForLeave } from './ApplyForLeave.tsx'
import { applyForLeave, applyForLeaveInsufficientBalance } from '../../mocks/applyForLeave.ts'

function setup(data = applyForLeave) {
  const onSubmit = vi.fn()
  const onCancel = vi.fn()
  render(<ApplyForLeave data={data} onSubmit={onSubmit} onCancel={onCancel} />)
  const form = screen.getByRole('region', { name: 'Leave details' })
  const summary = screen.getByRole('region', { name: 'Request summary' })
  const value = (label: string) => within(summary).getByText(label).nextElementSibling?.textContent
  return { onSubmit, onCancel, form, summary, value }
}

describe('ApplyForLeave', () => {
  it('compose l’en-tête, le formulaire et le résumé de la maquette 5:44', () => {
    const { form, summary, value } = setup()
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'My Leave' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('heading', { level: 1, name: 'Apply for leave' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'My leave' })).toHaveAttribute('href', '#/leave')

    expect(within(form).getByRole('combobox', { name: 'Leave type' })).toHaveValue('casual')
    expect(within(form).getByLabelText('Start date')).toHaveValue('2026-12-28')
    expect(within(form).getByLabelText('End date')).toHaveValue('2026-12-29')
    expect(within(form).getByRole('status')).toHaveTextContent('2 working days. Weekends and company holidays are excluded.')
    expect(within(form).getByRole('group', { name: 'Attachment' })).toBeInTheDocument()

    expect(value('Duration')).toBe('2 days')
    expect(value('Balance now')).toBe('8 days')
    expect(value('Balance after')).toBe('6 days')
    expect(within(summary).getByRole('list', { name: 'Approval flow' }).children).toHaveLength(3)
    expect(within(summary).getByText('No teammates are on leave on these dates.')).toBeInTheDocument()
  })

  it('envoie la demande avec le nombre de jours ouvrés', () => {
    const { onSubmit, form } = setup()
    fireEvent.click(within(form).getByRole('button', { name: 'Submit request' }))
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ leaveType: 'casual', endDate: '2026-12-29', days: 2 }))
  })

  it('revient sur My Leave avec Cancel', () => {
    const { onCancel, onSubmit, form } = setup()
    fireEvent.click(within(form).getByRole('button', { name: 'Cancel' }))
    expect(onCancel).toHaveBeenCalledOnce()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('affiche l’erreur de solde 9:424 et désactive l’envoi', () => {
    const { onSubmit, form, summary, value } = setup(applyForLeaveInsufficientBalance)
    const alert = within(form).getByRole('alert')
    expect(alert).toHaveTextContent('Not enough Casual leave')
    expect(alert).toHaveTextContent('You requested 9 days, but only 8 days are left.')
    const endDate = within(form).getByLabelText('End date')
    expect(endDate).toHaveAttribute('aria-invalid', 'true')
    expect(endDate.getAttribute('aria-describedby')).toContain(alert.id)
    expect(within(form).queryByRole('group', { name: 'Attachment' })).not.toBeInTheDocument()

    const submit = within(form).getByRole('button', { name: 'Submit request' })
    expect(submit).toBeDisabled()
    fireEvent.submit(submit.closest('form')!)
    expect(onSubmit).not.toHaveBeenCalled()

    expect(value('Duration')).toBe('9 days')
    expect(value('Balance after')).toBe('−1 day')
    expect(within(summary).queryByRole('list', { name: 'Approval flow' })).not.toBeInTheDocument()
    expect(within(summary).queryByRole('status')).not.toBeInTheDocument()
  })

  it('recalcule en direct : changer de date ou de type lève l’erreur', () => {
    const { form, value } = setup(applyForLeaveInsufficientBalance)
    fireEvent.change(within(form).getByLabelText('End date'), { target: { value: '2027-01-07' } })
    expect(value('Duration')).toBe('8 days')
    expect(value('Balance after')).toBe('0 days')
    expect(within(form).getByRole('button', { name: 'Submit request' })).toBeEnabled()

    fireEvent.change(within(form).getByLabelText('End date'), { target: { value: '2027-01-08' } })
    expect(within(form).getByRole('alert')).toBeInTheDocument()
    fireEvent.change(within(form).getByRole('combobox', { name: 'Leave type' }), { target: { value: 'unpaid' } })
    expect(within(form).queryByRole('alert')).not.toBeInTheDocument()
    expect(value('Balance after')).toBe('No yearly limit')
  })

  it('ramène la période sur un jour et compte 0.5 jour avec Half day', () => {
    const { form, value } = setup()
    fireEvent.click(within(form).getByRole('checkbox', { name: 'Half day' }))
    expect(within(form).getByLabelText('End date')).toHaveValue('2026-12-28')
    expect(value('Duration')).toBe('0.5 day')
    expect(value('Balance after')).toBe('7.5 days')

    fireEvent.change(within(form).getByLabelText('End date'), { target: { value: '2026-12-30' } })
    expect(within(form).getByRole('checkbox', { name: 'Half day' })).not.toBeChecked()
    expect(value('Duration')).toBe('3 days')
  })

  it('affiche le nom de la pièce jointe simulée', () => {
    const { form } = setup()
    const input = within(form).getByRole('group', { name: 'Attachment' }).querySelector('input[type="file"]')!
    fireEvent.change(input, { target: { files: [new File(['%PDF'], 'invitation.pdf', { type: 'application/pdf' })] } })
    expect(within(form).getByText('invitation.pdf')).toBeInTheDocument()
  })
})
