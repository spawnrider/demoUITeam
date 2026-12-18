import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox } from './Checkbox.tsx'

describe('Checkbox', () => {
  it('est une case à cocher nommée par son libellé, de 18 px par défaut', () => {
    const { container } = render(<Checkbox label="Keep me signed in" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Keep me signed in' })
    expect(checkbox).not.toBeChecked()
    expect(container.firstElementChild).toHaveAttribute('data-size', '18')
  })

  it('accepte la taille 16', () => {
    const { container } = render(<Checkbox label="Half day" size={16} />)
    expect(container.firstElementChild).toHaveAttribute('data-size', '16')
  })

  it('se coche au clic sur le libellé (non contrôlé)', () => {
    const onChange = vi.fn()
    render(<Checkbox label="Half day" onChange={onChange} />)
    fireEvent.click(screen.getByText('Half day'))
    expect(screen.getByRole('checkbox')).toBeChecked()
    expect(onChange).toHaveBeenCalledOnce()
  })

  it('reflète l’état contrôlé', () => {
    render(<Checkbox label="Half day" checked onChange={() => {}} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('dessine une coche décorative de 12 px', () => {
    const { container } = render(<Checkbox label="Half day" defaultChecked />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', 'check')
    expect(svg).toHaveAttribute('width', '12')
    expect(svg?.parentElement).toHaveAttribute('aria-hidden', 'true')
  })

  it('peut être désactivée', () => {
    const onChange = vi.fn()
    render(<Checkbox label="Half day" disabled onChange={onChange} />)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeDisabled()
    fireEvent.click(screen.getByText('Half day'))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('est atteignable au clavier', () => {
    render(<Checkbox label="Half day" />)
    const checkbox = screen.getByRole('checkbox')
    checkbox.focus()
    expect(checkbox).toHaveFocus()
  })
})
