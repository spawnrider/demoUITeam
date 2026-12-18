import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Textarea } from './Textarea.tsx'

describe('Textarea', () => {
  it('est une zone de texte nommée, en taille md par défaut', () => {
    render(<Textarea aria-label="Reason" />)
    expect(screen.getByRole('textbox', { name: 'Reason' })).toHaveAttribute('data-size', 'md')
  })

  it('accepte la taille sm, le texte indicatif et l’attribut required', () => {
    render(<Textarea aria-label="Comment" size="sm" placeholder="Add a comment (required to reject)" required />)
    const textarea = screen.getByRole('textbox', { name: 'Comment' })
    expect(textarea).toHaveAttribute('data-size', 'sm')
    expect(textarea).toHaveAttribute('placeholder', 'Add a comment (required to reject)')
    expect(textarea).toBeRequired()
  })

  it('remonte la saisie et signale l’erreur', () => {
    const onChange = vi.fn()
    render(<Textarea aria-label="Comment" invalid onChange={onChange} />)
    const textarea = screen.getByRole('textbox')
    fireEvent.change(textarea, { target: { value: 'Overlaps with release.' } })
    expect(onChange).toHaveBeenCalledOnce()
    expect(textarea).toHaveAttribute('aria-invalid', 'true')
  })
})
