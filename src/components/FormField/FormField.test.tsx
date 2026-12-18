import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FormField } from './FormField.tsx'
import { Select } from '../Select/Select.tsx'
import { TextInput } from '../TextInput/TextInput.tsx'
import { DateInput } from '../DateInput/DateInput.tsx'
import { Textarea } from '../Textarea/Textarea.tsx'

const options = [{ value: 'casual', label: 'Casual leave' }]

describe('FormField', () => {
  it('relie le libellé au contrôle enfant', () => {
    render(
      <FormField label="Leave type">
        <Select options={options} />
      </FormField>,
    )
    expect(screen.getByRole('combobox', { name: 'Leave type' })).toBeInTheDocument()
  })

  it('utilise htmlFor comme identifiant du contrôle', () => {
    render(
      <FormField label="Reason" htmlFor="reason">
        <Textarea />
      </FormField>,
    )
    expect(screen.getByRole('textbox', { name: 'Reason' })).toHaveAttribute('id', 'reason')
  })

  it('décrit le contrôle par l’aide', () => {
    render(
      <FormField label="Work email" hint="Use your company address.">
        <TextInput type="email" />
      </FormField>,
    )
    const input = screen.getByRole('textbox', { name: 'Work email' })
    expect(input).toHaveAccessibleDescription('Use your company address.')
    expect(input).not.toHaveAttribute('aria-invalid')
  })

  it('passe le contrôle en erreur et l’annonce dans la description', () => {
    render(
      <FormField label="End date" hint="Inclusive." error="Not enough Casual leave.">
        <DateInput defaultValue="2027-01-08" />
      </FormField>,
    )
    const input = screen.getByLabelText('End date')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Not enough Casual leave. Inclusive.')
    expect(screen.getByText('Not enough Casual leave.')).toBeInTheDocument()
  })

  it('laisse le contrôle compléter la description', () => {
    render(
      <>
        <p id="extra">Extra</p>
        <FormField label="Reason" hint="Hint">
          <Textarea aria-describedby="extra" />
        </FormField>
      </>,
    )
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Hint Extra')
  })
})
