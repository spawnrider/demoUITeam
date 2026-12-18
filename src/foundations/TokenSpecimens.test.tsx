import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import tokensCss from '../styles/tokens.css?raw'
import { TokenSpecimens } from './TokenSpecimens.tsx'
import { shapeSpecimens, textSpecimens } from './specimens.ts'

describe('TokenSpecimens', () => {
  it('reproduit chaque nœud cité avec son token typographique', () => {
    const { container } = render(<TokenSpecimens />)
    for (const { node, font, text } of textSpecimens) {
      const sample = container.querySelector(`[data-node="${node}"]`)
      expect(sample, node).toHaveTextContent(text)
      expect(sample?.getAttribute('style')).toContain(`var(${font})`)
    }
  })

  it('affiche une forme par rayon ou alias de couleur', () => {
    render(<TokenSpecimens />)
    const list = screen.getByRole('list', { name: 'Rayons et couleurs' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(shapeSpecimens.length)
  })

  it("n'utilise que des tokens déclarés dans tokens.css", () => {
    const used = [
      ...textSpecimens.flatMap((s) => [s.font, s.color, s.background]),
      ...shapeSpecimens.flatMap((s) => [s.radius, s.color, ...(s.fill ? [s.fill.color] : [])]),
    ]
    for (const token of used) expect(tokensCss, token).toContain(`${token}:`)
  })
})
