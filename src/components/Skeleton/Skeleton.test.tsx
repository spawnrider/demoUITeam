import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Skeleton } from './Skeleton.tsx'

describe('Skeleton', () => {
  it('est décoratif', () => {
    const { container } = render(<Skeleton />)
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
  })

  it('applique la largeur et la hauteur en px', () => {
    const { container } = render(<Skeleton width={110} height={14} />)
    const el = container.firstElementChild as HTMLElement
    expect(el.style.width).toBe('110px')
    expect(el.style.height).toBe('14px')
  })

  it('accepte une longueur CSS et s’étire par défaut', () => {
    const { container, rerender } = render(<Skeleton />)
    expect((container.firstElementChild as HTMLElement).style.width).toBe('100%')
    rerender(<Skeleton width="50%" />)
    expect((container.firstElementChild as HTMLElement).style.width).toBe('50%')
  })

  it.each(['xs', 'full'] as const)('applique le rayon %s', (radius) => {
    const { container } = render(<Skeleton radius={radius} />)
    expect(container.firstElementChild).toHaveAttribute('data-radius', radius)
  })
})
