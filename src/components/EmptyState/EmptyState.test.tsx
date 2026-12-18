import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button } from '../Button/Button.tsx'
import { EmptyState } from './EmptyState.tsx'

describe('EmptyState', () => {
  it('affiche l’icône décorative, le titre en h3 et le texte', () => {
    const { container } = render(
      <EmptyState icon="calendar-empty" title="No applications yet" description="Your requests will appear here." />,
    )
    expect(screen.getByRole('heading', { level: 3, name: 'No applications yet' })).toBeInTheDocument()
    expect(screen.getByText('Your requests will appear here.')).toBeInTheDocument()
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', 'calendar-empty')
    expect(svg).toHaveAttribute('width', '24')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('rend l’action fournie', () => {
    render(
      <EmptyState icon="calendar-empty" title="No applications yet" action={<Button iconStart="plus">Apply for leave</Button>} />,
    )
    expect(screen.getByRole('button', { name: 'Apply for leave' })).toBeInTheDocument()
  })

  it('accepte un autre niveau de titre', () => {
    render(<EmptyState icon="calendar-empty" title="Not designed yet" headingLevel={2} />)
    expect(screen.getByRole('heading', { level: 2, name: 'Not designed yet' })).toBeInTheDocument()
  })
})
