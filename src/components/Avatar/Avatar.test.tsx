import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Avatar } from './Avatar.tsx'

describe('Avatar', () => {
  it('a pour nom accessible le nom complet', () => {
    render(<Avatar initials="PN" name="Priya Nair" />)
    const img = screen.getByRole('img', { name: 'Priya Nair' })
    expect(img).toHaveTextContent('PN')
  })

  it('a 32 px par défaut', () => {
    render(<Avatar initials="PN" name="Priya Nair" />)
    expect(screen.getByRole('img')).toHaveAttribute('data-size', '32')
  })

  it.each([32, 36, 40] as const)('accepte la taille %i', (size) => {
    render(<Avatar initials="PN" name="Priya Nair" size={size} />)
    expect(screen.getByRole('img')).toHaveAttribute('data-size', String(size))
  })
})
