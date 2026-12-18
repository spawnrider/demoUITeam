import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthLayout } from './AuthLayout.tsx'

describe('AuthLayout', () => {
  it('place le logo, le titre, l’accroche et la mention dans le panneau de marque, le contenu dans main', () => {
    render(
      <AuthLayout title="Leave in one calm place." lead="Apply for time off." footnote="© 2026 Cadence">
        <p>Formulaire</p>
      </AuthLayout>,
    )
    const brand = screen.getByRole('complementary', { name: 'Cadence' })
    expect(within(brand).getByText('Cadence')).toBeInTheDocument()
    expect(within(brand).getByText('Leave in one calm place.')).toBeInTheDocument()
    expect(within(brand).getByText('Apply for time off.')).toBeInTheDocument()
    expect(within(brand).getByText('© 2026 Cadence')).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByText('Formulaire')).toBeInTheDocument()
  })
})
