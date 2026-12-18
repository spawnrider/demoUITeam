import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FoundationsPage } from './FoundationsPage.tsx'
import { aliasTokens, colorTokens } from './foundations.ts'

describe('FoundationsPage', () => {
  it('affiche le titre et les cinq sections de tokens', () => {
    render(<FoundationsPage />)
    expect(screen.getByRole('heading', { level: 1, name: 'Cadence — Fondations' })).toBeInTheDocument()
    for (const name of ['Couleurs', 'Alias sémantiques', 'Typographie', 'Espacements', 'Rayons et ombre']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
  })

  it('affiche une pastille par couleur', () => {
    render(<FoundationsPage />)
    const section = screen.getByRole('region', { name: 'Couleurs' })
    expect(within(section).getAllByRole('listitem')).toHaveLength(colorTokens.length)
  })

  it("affiche les alias de couleur et l'opacité désactivée", () => {
    render(<FoundationsPage />)
    const section = screen.getByRole('region', { name: 'Alias sémantiques' })
    expect(within(section).getAllByRole('listitem')).toHaveLength(aliasTokens.length + 1)
    expect(within(section).getByText('--opacity-disabled')).toBeInTheDocument()
  })

  it('applique les classes CSS Modules', () => {
    const { container } = render(<FoundationsPage />)
    expect(container.querySelector('main')?.className).toMatch(/page/)
  })
})
