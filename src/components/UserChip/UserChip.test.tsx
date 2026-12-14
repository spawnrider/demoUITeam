import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { UserChip } from './UserChip.tsx'

describe('UserChip', () => {
  it('affiche le nom une seule fois pour les technologies d’assistance', () => {
    render(<UserChip name="Priya Nair" initials="PN" />)
    expect(screen.getByText('Priya Nair')).toBeInTheDocument()
    expect(screen.queryByRole('img')).toBeNull()
  })

  it('affiche un avatar de 32 px avec les initiales', () => {
    render(<UserChip name="Priya Nair" initials="PN" />)
    expect(screen.getByText('PN').closest('[data-size]')).toHaveAttribute('data-size', '32')
  })
})
