import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { StatCard } from './StatCard.tsx'

describe('StatCard', () => {
  it('expose un groupe nommé par le libellé, avec valeur, unité et légende', () => {
    render(<StatCard label="Casual leave" value={8} unit="days left" caption="4 of 12 days used" />)
    const group = screen.getByRole('group', { name: 'Casual leave' })
    expect(group).toHaveTextContent('8days left')
    expect(screen.getByText('4 of 12 days used')).toBeInTheDocument()
  })

  it('affiche la barre de progression seulement si `progress` est fourni', () => {
    const { rerender } = render(<StatCard label="Unpaid leave" value={2} unit="days taken" />)
    expect(screen.queryByRole('progressbar')).toBeNull()

    rerender(
      <StatCard label="Casual leave" value={8} progress={{ value: 4, max: 12, valueText: '4 of 12 days used' }} />,
    )
    const bar = screen.getByRole('progressbar', { name: 'Casual leave' })
    expect(bar).toHaveAttribute('aria-valuenow', '4')
    expect(bar).toHaveAttribute('aria-valuemax', '12')
    expect(bar).toHaveAttribute('aria-valuetext', '4 of 12 days used')
  })

  it('passe en statistique avec un point décoratif quand `indicator` est fourni', () => {
    render(<StatCard label="Present" value="9 days" indicator="approved" />)
    const group = screen.getByRole('group', { name: 'Present' })
    expect(group).toHaveAttribute('data-kind', 'stat')
    expect(group.querySelector('[data-tone="approved"]')).toHaveAttribute('aria-hidden', 'true')
  })

  it('applique la taille compacte', () => {
    render(<StatCard label="Casual leave" value={8} unit="left" size="compact" />)
    expect(screen.getByRole('group', { name: 'Casual leave' })).toHaveAttribute('data-size', 'compact')
  })

  it('affiche le squelette et signale le chargement', () => {
    render(<StatCard label="Casual leave" value={8} unit="days left" loading />)
    const group = screen.getByRole('group', { name: 'Casual leave' })
    expect(group).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByText('8')).toBeNull()
    expect(group.querySelectorAll('[aria-hidden="true"]')).toHaveLength(4)
  })
})
