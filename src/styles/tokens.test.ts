import { describe, expect, it } from 'vitest'
import tokensCss from './tokens.css?raw'
import { colorTokens, radiusTokens, spaceTokens, typeTokens } from '../foundations/foundations.ts'

const declarations = [...tokensCss.matchAll(/^\s*(--[\w-]+)\s*:([^;]*);(.*)$/gm)].map(
  ([, name, value, rest]) => ({ name, value: value.trim(), rest }),
)
const declared = new Set(declarations.map((d) => d.name))

describe('tokens.css', () => {
  it('expose les 28 couleurs Figma', () => {
    expect(declarations.filter((d) => d.name.startsWith('--color-'))).toHaveLength(28)
  })

  it('déclare tous les tokens listés dans la page Fondations', () => {
    const listed = [
      ...colorTokens,
      ...typeTokens,
      ...spaceTokens,
      ...radiusTokens,
      { token: '--shadow-overlay' },
      { token: '--letter-spacing-overline' },
    ].map((t) => t.token)
    for (const token of listed) expect(declared, token).toContain(token)
  })

  it('documente chaque token par un commentaire de correspondance Figma', () => {
    const undocumented = declarations.filter((d) => !d.rest.includes('/*')).map((d) => d.name)
    expect(undocumented).toEqual([])
  })

  it("respecte l'échelle typographique du Style guide", () => {
    const font = (name: string) => declarations.find((d) => d.name === name)?.value
    expect(font('--font-display')).toMatch(/^600 32px\/40px/)
    expect(font('--font-heading')).toMatch(/^600 24px\/32px/)
    expect(font('--font-body')).toMatch(/^400 14px\/20px/)
    expect(font('--font-overline')).toMatch(/^500 10px\/14px/)
  })
})
