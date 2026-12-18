import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DateTile } from './DateTile.tsx'

describe('DateTile', () => {
  it('affiche le jour et le mois', () => {
    render(<DateTile day={18} month="Dec" />)
    expect(screen.getByText('18')).toBeInTheDocument()
    expect(screen.getByText('Dec')).toBeInTheDocument()
  })

  it('est nommé par la date complète', () => {
    render(<DateTile day={18} month="Dec" label="18 December 2026" />)
    expect(screen.getByRole('img', { name: '18 December 2026' })).toBeInTheDocument()
  })

  it('se nomme « jour mois » par défaut', () => {
    render(<DateTile day={25} month="Dec" />)
    expect(screen.getByRole('img', { name: '25 Dec' })).toBeInTheDocument()
  })
})
