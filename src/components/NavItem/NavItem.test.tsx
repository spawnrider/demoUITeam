import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { NavItem } from './NavItem.tsx'

describe('NavItem', () => {
  it('est un lien nommé par son libellé', () => {
    render(<NavItem icon="calendar" label="My Leave" href="/leave" />)
    const link = screen.getByRole('link', { name: 'My Leave' })
    expect(link).toHaveAttribute('href', '/leave')
    expect(link).not.toHaveAttribute('aria-current')
  })

  it('marque la page courante avec aria-current', () => {
    render(<NavItem icon="grid" label="Dashboard" href="/" active />)
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page')
  })

  it('affiche une icône décorative de 20 px', () => {
    render(<NavItem icon="grid" label="Dashboard" href="/" />)
    const svg = screen.getByRole('link').querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', 'grid')
    expect(svg).toHaveAttribute('width', '20')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })
})
