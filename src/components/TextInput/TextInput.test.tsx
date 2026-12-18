import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TextInput } from './TextInput.tsx'

describe('TextInput', () => {
  it('est un champ texte nommé avec une icône de tête décorative', () => {
    const { container } = render(<TextInput type="email" iconStart="mail" aria-label="Work email" />)
    expect(screen.getByRole('textbox', { name: 'Work email' })).toHaveAttribute('type', 'email')
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', 'mail')
    expect(svg).toHaveAttribute('width', '18')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('montre et masque le mot de passe', () => {
    const { container } = render(<TextInput type="password" iconStart="lock" aria-label="Password" />)
    const input = container.querySelector('input')!
    const toggle = screen.getByRole('button', { name: 'Show password' })
    expect(input).toHaveAttribute('type', 'password')
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    expect(toggle).toHaveAttribute('aria-controls', input.id)
    fireEvent.click(toggle)
    expect(input).toHaveAttribute('type', 'text')
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(toggle)
    expect(input).toHaveAttribute('type', 'password')
  })

  it('accepte une action de fin personnalisée ou aucune', () => {
    const { rerender } = render(<TextInput type="password" aria-label="Password" endAction={<button type="button">Help</button>} />)
    expect(screen.getByRole('button', { name: 'Help' })).toBeInTheDocument()
    rerender(<TextInput type="password" aria-label="Password" endAction={null} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('remonte la saisie et signale l’erreur', () => {
    const onChange = vi.fn()
    const { container } = render(<TextInput aria-label="Name" invalid onChange={onChange} />)
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'Priya' } })
    expect(onChange).toHaveBeenCalledOnce()
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(container.firstElementChild).toHaveAttribute('data-invalid', 'true')
  })
})
