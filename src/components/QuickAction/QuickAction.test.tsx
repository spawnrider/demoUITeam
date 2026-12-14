import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { QuickAction } from './QuickAction.tsx'

describe('QuickAction', () => {
  it('rend un lien avec href, nommé par le titre et la description', () => {
    render(<QuickAction icon="plus" title="Apply for leave" description="Plan time off" href="#apply" />)
    const link = screen.getByRole('link', { name: 'Apply for leave Plan time off' })
    expect(link).toHaveAttribute('href', '#apply')
  })

  it('rend un bouton sans href et appelle onClick', () => {
    const onClick = vi.fn()
    render(<QuickAction icon="clock" title="Regularise attendance" description="Fix a missed punch" onClick={onClick} />)
    const button = screen.getByRole('button', { name: /Regularise attendance/ })
    expect(button).toHaveAttribute('type', 'button')
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('affiche une icône décorative de 18 px', () => {
    const { container } = render(<QuickAction icon="download" title="Download payslip" description="November 2026" href="#" />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', 'download')
    expect(svg).toHaveAttribute('width', '18')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('est atteignable au clavier', () => {
    render(<QuickAction icon="user" title="Update profile" description="Contact and bank details" href="#p" />)
    const link = screen.getByRole('link')
    link.focus()
    expect(link).toHaveFocus()
  })
})
