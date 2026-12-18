import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PersonCell } from './PersonCell.tsx'

describe('PersonCell', () => {
  it('affiche le nom et la ligne secondaire, avatar décoratif', () => {
    const { container } = render(<PersonCell name="Priya Nair" initials="PN" secondary="priya.nair@orbitlabs.in" />)
    expect(screen.getByText('Priya Nair')).toBeInTheDocument()
    expect(screen.getByText('priya.nair@orbitlabs.in')).toBeInTheDocument()
    // Le nom n'est lu qu'une fois : l'avatar est masqué.
    expect(screen.queryByRole('img')).toBeNull()
    expect(container.firstElementChild).toHaveAttribute('data-size', 'md')
  })

  it('accepte la taille sm du tableau des demandes', () => {
    const { container } = render(<PersonCell name="Priya Nair" initials="PN" secondary="Design" size="sm" />)
    expect(container.firstElementChild).toHaveAttribute('data-size', 'sm')
  })

  it('accepte la taille lg du panneau de revue (avatar 40)', () => {
    const { container } = render(
      <PersonCell name="Priya Nair" initials="PN" secondary="Design · Reports to Rahul Mehta" size="lg" />,
    )
    expect(container.firstElementChild).toHaveAttribute('data-size', 'lg')
    expect(container.querySelector('[data-size="40"]')).not.toBeNull()
  })
})
