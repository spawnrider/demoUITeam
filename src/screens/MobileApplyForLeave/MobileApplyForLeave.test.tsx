import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MobileApplyForLeave } from './MobileApplyForLeave.tsx'
import { applyForLeave, applyForLeaveInsufficientBalance } from '../../mocks/applyForLeave.ts'

function setup(data = applyForLeave) {
  const onSubmit = vi.fn()
  const onBack = vi.fn()
  render(<MobileApplyForLeave data={data} onSubmit={onSubmit} onBack={onBack} />)
  const form = screen.getByRole('form', { name: 'Leave details' })
  const submit = screen.getByRole('button', { name: 'Submit request' })
  return { onSubmit, onBack, form, submit }
}

describe('MobileApplyForLeave', () => {
  it('compose la barre avec retour et le formulaire mobile de la maquette 17:583', () => {
    const { form, submit } = setup()
    expect(screen.getByRole('heading', { level: 1, name: 'Apply for leave' })).toBeInTheDocument()
    expect(within(form).getByRole('combobox', { name: 'Leave type' })).toHaveValue('casual')
    expect(within(form).getByLabelText('Start date')).toHaveValue('2026-12-28')
    expect(within(form).getByLabelText('End date')).toHaveValue('2026-12-29')
    expect(within(form).getByRole('status')).toHaveTextContent('2 working days · 6 days left after this')
    expect(within(form).getByText('Attach a file (optional)')).toBeInTheDocument()

    // Sans résumé, sans titre de carte, sans Cancel ; l'envoi est dans l'ActionBar, hors du formulaire.
    expect(screen.queryByRole('region', { name: 'Request summary' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Leave details' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument()
    expect(within(form).queryByRole('button', { name: 'Submit request' })).not.toBeInTheDocument()
    expect(submit).toHaveAttribute('form', form.id)
  })

  it('envoie la demande avec le nombre de jours ouvrés', () => {
    const { onSubmit, form } = setup()
    // jsdom n'associe pas le bouton externe au formulaire : on soumet le formulaire relié.
    fireEvent.submit(form)
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ leaveType: 'casual', endDate: '2026-12-29', days: 2 }))
  })

  it('recalcule le solde restant quand la période change', () => {
    const { form } = setup()
    fireEvent.change(within(form).getByLabelText('End date'), { target: { value: '2026-12-31' } })
    expect(within(form).getByRole('status')).toHaveTextContent('4 working days · 4 days left after this')
  })

  it('n’affiche que les jours ouvrés pour un congé sans limite', () => {
    const { form } = setup()
    fireEvent.change(within(form).getByRole('combobox', { name: 'Leave type' }), { target: { value: 'unpaid' } })
    expect(within(form).getByRole('status')).toHaveTextContent(/^2 working days$/)
  })

  it('revient sur My Leave avec le bouton retour', () => {
    const { onBack, onSubmit } = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(onBack).toHaveBeenCalledOnce()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('désactive l’envoi quand le solde est insuffisant', () => {
    const { onSubmit, form, submit } = setup(applyForLeaveInsufficientBalance)
    expect(within(form).getByRole('alert')).toHaveTextContent('Not enough Casual leave')
    expect(within(form).queryByText('Attach a file (optional)')).not.toBeInTheDocument()
    expect(submit).toBeDisabled()
    fireEvent.submit(form)
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
