import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { IconButton } from './IconButton.tsx'

describe('IconButton', () => {
  it('est un bouton outline nommé par label, avec une icône décorative de 16 px', () => {
    render(<IconButton icon="chevron-left" label="Previous month" />)
    const button = screen.getByRole('button', { name: 'Previous month' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-variant', 'outline')
    const svg = button.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', 'chevron-left')
    expect(svg).toHaveAttribute('width', '16')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('ghost porte une icône de 18 px', () => {
    render(<IconButton icon="x" label="Close" variant="ghost" />)
    const button = screen.getByRole('button', { name: 'Close' })
    expect(button).toHaveAttribute('data-variant', 'ghost')
    expect(button.querySelector('svg')).toHaveAttribute('width', '18')
  })

  it('appelle onClick', () => {
    const onClick = vi.fn()
    render(<IconButton icon="download" label="Download payslip" onClick={onClick} />)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('est atteignable au clavier', () => {
    render(<IconButton icon="chevron-right" label="Next month" />)
    const button = screen.getByRole('button')
    button.focus()
    expect(button).toHaveFocus()
  })
})
