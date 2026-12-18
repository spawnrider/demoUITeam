import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DateInput } from './DateInput.tsx'

describe('DateInput', () => {
  it('est un champ de date natif nommé, avec une icône calendrier décorative', () => {
    const { container } = render(<DateInput aria-label="Start date" defaultValue="2026-12-28" />)
    const input = screen.getByLabelText('Start date')
    expect(input).toHaveAttribute('type', 'date')
    expect(input).toHaveValue('2026-12-28')
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', 'calendar-blank')
    expect(svg).toHaveAttribute('width', '16')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('remonte le changement de date', () => {
    const onChange = vi.fn()
    render(<DateInput aria-label="Start date" onChange={onChange} />)
    fireEvent.change(screen.getByLabelText('Start date'), { target: { value: '2027-01-08' } })
    expect(onChange).toHaveBeenCalledOnce()
  })

  it('signale l’erreur et peut être désactivé', () => {
    render(<DateInput aria-label="End date" invalid disabled />)
    const input = screen.getByLabelText('End date')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toBeDisabled()
  })
})
