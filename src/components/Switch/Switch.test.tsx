import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Switch } from './Switch.tsx'

describe('Switch', () => {
  it('est un interrupteur nommé, off par défaut', () => {
    render(<Switch label="Requires approval" />)
    const toggle = screen.getByRole('switch', { name: 'Requires approval' })
    expect(toggle).toHaveAttribute('aria-checked', 'false')
    expect(toggle).toHaveAttribute('type', 'button')
  })

  it('bascule au clic en mode non contrôlé et notifie le nouvel état', () => {
    const onChange = vi.fn()
    render(<Switch label="Requires approval" onChange={onChange} />)
    const toggle = screen.getByRole('switch')
    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    expect(onChange).toHaveBeenLastCalledWith(true)
    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'false')
    expect(onChange).toHaveBeenLastCalledWith(false)
  })

  it('suit la prop checked en mode contrôlé', () => {
    const onChange = vi.fn()
    const { rerender } = render(<Switch label="Requires approval" checked onChange={onChange} />)
    const toggle = screen.getByRole('switch')
    fireEvent.click(toggle)
    expect(onChange).toHaveBeenCalledWith(false)
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    rerender(<Switch label="Requires approval" checked={false} onChange={onChange} />)
    expect(toggle).toHaveAttribute('aria-checked', 'false')
  })

  it('ne bascule pas désactivé', () => {
    const onChange = vi.fn()
    render(<Switch label="Requires approval" disabled onChange={onChange} />)
    fireEvent.click(screen.getByRole('switch'))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('est atteignable au clavier', () => {
    render(<Switch label="Requires approval" />)
    const toggle = screen.getByRole('switch')
    toggle.focus()
    expect(toggle).toHaveFocus()
  })
})
