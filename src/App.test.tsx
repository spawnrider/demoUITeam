import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App.tsx'
import { foundationsHash, storybookUrl } from './appLinks.ts'

describe('App', () => {
  afterEach(() => {
    window.location.hash = ''
  })

  it('affiche le dashboard employé par défaut, avec les liens de la maquette', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Good morning, Priya' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'View all' })).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Team calendar' })).toBeInTheDocument()
  })

  it('relie le catalogue Storybook et la page des tokens', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Catalogue des composants (Storybook)' })).toHaveAttribute('href', storybookUrl)
    expect(screen.getByRole('link', { name: 'Fondations (tokens)' })).toHaveAttribute('href', foundationsHash)
  })

  it('affiche la page des tokens sur #/fondations', () => {
    render(<App />)
    act(() => {
      window.location.hash = foundationsHash
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })
    expect(screen.getByRole('heading', { level: 1, name: 'Cadence — Fondations' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Dashboard employé' })).toHaveAttribute('href', '#/dashboard')
  })
})
