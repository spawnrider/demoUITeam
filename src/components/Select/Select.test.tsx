import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Select } from './Select.tsx'

const options = [
  { value: 'casual', label: 'Casual leave' },
  { value: 'sick', label: 'Sick leave' },
]

describe('Select', () => {
  it('est une liste native nommée, en taille field par défaut', () => {
    const { container } = render(<Select options={options} aria-label="Leave type" />)
    expect(screen.getByRole('combobox', { name: 'Leave type' })).toHaveValue('casual')
    expect(screen.getAllByRole('option')).toHaveLength(2)
    expect(container.firstElementChild).toHaveAttribute('data-size', 'field')
  })

  it.each(['sm', 'md', 'lg'] as const)('accepte la taille de filtre %s, avec un chevron de 14', (size) => {
    const { container } = render(<Select options={options} aria-label="Status" size={size} />)
    expect(container.firstElementChild).toHaveAttribute('data-size', size)
    expect(container.querySelector('svg')).toHaveAttribute('width', '14')
  })

  it('dessine un chevron décoratif de 16 en taille field', () => {
    const { container } = render(<Select options={options} aria-label="Leave type" />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', 'chevron-down')
    expect(svg).toHaveAttribute('width', '16')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('remonte le changement de valeur', () => {
    const onChange = vi.fn()
    render(<Select options={options} aria-label="Leave type" onChange={onChange} />)
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'sick' } })
    expect(onChange).toHaveBeenCalledOnce()
    expect(screen.getByRole('combobox')).toHaveValue('sick')
  })

  it('signale l’erreur', () => {
    render(<Select options={options} aria-label="Leave type" invalid />)
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('peut être désactivée et reçoit le focus sinon', () => {
    const { rerender } = render(<Select options={options} aria-label="Leave type" />)
    screen.getByRole('combobox').focus()
    expect(screen.getByRole('combobox')).toHaveFocus()
    rerender(<Select options={options} aria-label="Leave type" disabled />)
    expect(screen.getByRole('combobox')).toBeDisabled()
  })
})
