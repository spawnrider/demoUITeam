import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Dot } from './Dot.tsx'

describe('Dot', () => {
  it('est décoratif et mesure 8 px par défaut', () => {
    const { container } = render(<Dot tone="approved" />)
    const dot = container.firstElementChild
    expect(dot).toHaveAttribute('aria-hidden', 'true')
    expect(dot).toHaveAttribute('data-size', '8')
    expect(dot).toHaveAttribute('data-tone', 'approved')
    expect(dot).not.toHaveAttribute('data-outlined')
  })

  it.each([6, 8, 10] as const)('accepte la taille %i', (size) => {
    const { container } = render(<Dot tone="brand" size={size} />)
    expect(container.firstElementChild).toHaveAttribute('data-size', String(size))
  })

  it('a un contour pour les tons de type de congé', () => {
    const { container } = render(<Dot tone="casual" size={10} outlined />)
    expect(container.firstElementChild).toHaveAttribute('data-outlined', 'true')
  })

  it('prend un nom accessible avec label', () => {
    render(<Dot tone="brand" label="Unread" />)
    expect(screen.getByRole('img', { name: 'Unread' })).toBeInTheDocument()
  })
})
