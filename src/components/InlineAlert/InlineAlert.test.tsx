import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { InlineAlert } from './InlineAlert.tsx'

describe('InlineAlert', () => {
  it('est un statut avec l’icône info par défaut', () => {
    const { container } = render(<InlineAlert>2 working days.</InlineAlert>)
    const alert = screen.getByRole('status')
    expect(alert).toHaveTextContent('2 working days.')
    expect(alert).toHaveAttribute('data-tone', 'info')
    expect(container.querySelector('svg')).toHaveAttribute('data-icon', 'info')
  })

  it.each([
    ['success', 'check', '14'],
    ['warning', 'warning', '16'],
    ['danger', 'warning', '16'],
  ] as const)('prend l’icône du ton %s', (tone, icon, size) => {
    const { container } = render(<InlineAlert tone={tone}>Message</InlineAlert>)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', icon)
    expect(svg).toHaveAttribute('width', size)
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('annonce le ton danger avec role="alert" et affiche le titre', () => {
    render(
      <InlineAlert tone="danger" title="Not enough Casual leave">
        Only 8 days are left.
      </InlineAlert>,
    )
    const alert = screen.getByRole('alert')
    expect(alert).toHaveTextContent('Not enough Casual leave')
    expect(alert).toHaveTextContent('Only 8 days are left.')
  })

  it('masque l’icône avec icon={false}', () => {
    const { container } = render(<InlineAlert icon={false}>You are on track.</InlineAlert>)
    expect(container.querySelector('svg')).toBeNull()
  })

  it('accepte une autre icône et un rôle explicite', () => {
    const { container } = render(
      <InlineAlert icon="clock" role="note">
        Times are in IST
      </InlineAlert>,
    )
    expect(screen.getByRole('note')).toBeInTheDocument()
    expect(container.querySelector('svg')).toHaveAttribute('data-icon', 'clock')
  })
})
