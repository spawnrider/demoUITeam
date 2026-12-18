import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Divider } from './Divider.tsx'

describe('Divider', () => {
  it('est un séparateur sans libellé', () => {
    render(<Divider />)
    expect(screen.getByRole('separator')).toBeInTheDocument()
  })

  it('affiche le libellé entre deux traits décoratifs', () => {
    const { container } = render(<Divider label="or" />)
    expect(screen.getByText('or')).toBeInTheDocument()
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2)
  })
})
