import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SidebarProfile } from './SidebarProfile.tsx'

const props = { name: 'Priya Nair', role: 'Product designer', initials: 'PN' }

describe('SidebarProfile', () => {
  it('est un bouton nommé par le nom et le rôle quand onClick est fourni', () => {
    const onClick = vi.fn()
    render(<SidebarProfile {...props} onClick={onClick} />)
    const button = screen.getByRole('button', { name: 'Priya Nair Product designer' })
    expect(button).toHaveAttribute('type', 'button')
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it("n'est pas interactif sans onClick", () => {
    render(<SidebarProfile {...props} />)
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getByText('Priya Nair')).toBeInTheDocument()
    expect(screen.getByText('Product designer')).toBeInTheDocument()
  })

  it("masque l'avatar aux technologies d'assistance (nom déjà lu)", () => {
    render(<SidebarProfile {...props} />)
    expect(screen.queryByRole('img')).toBeNull()
    expect(screen.getByText('PN').closest('[data-size]')).toHaveAttribute('data-size', '36')
  })
})
