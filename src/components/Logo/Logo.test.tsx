import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Logo } from './Logo.tsx'

describe('Logo', () => {
  it('affiche le logotype et masque le repère aux technologies d’assistance', () => {
    const { container } = render(<Logo />)
    expect(screen.getByText('Cadence')).toBeInTheDocument()
    expect(screen.getByText('C')).toHaveAttribute('aria-hidden', 'true')
    expect(container.firstElementChild).toHaveAttribute('data-variant', 'default')
  })

  it('applique la variante inverse', () => {
    const { container } = render(<Logo variant="inverse" />)
    expect(container.firstElementChild).toHaveAttribute('data-variant', 'inverse')
    expect(container.firstElementChild?.className).toMatch(/inverse/)
  })

  it('n’est pas interactif', () => {
    render(<Logo />)
    expect(screen.queryByRole('link')).toBeNull()
    expect(screen.queryByRole('button')).toBeNull()
  })
})
