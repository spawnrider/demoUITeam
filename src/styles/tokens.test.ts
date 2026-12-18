import { describe, expect, it } from 'vitest'
import tokensCss from './tokens.css?raw'
import {
  aliasTokens,
  colorTokens,
  radiusTokens,
  spaceTokens,
  typeTokens,
} from '../foundations/foundations.ts'

const declarations = [...tokensCss.matchAll(/^\s*(--[\w-]+)\s*:([^;]*);(.*)$/gm)].map(
  ([, name, value, rest]) => ({ name, value: value.trim(), rest }),
)
const declared = new Set(declarations.map((d) => d.name))
const value = (name: string) => declarations.find((d) => d.name === name)?.value

describe('tokens.css', () => {
  it('expose les 28 couleurs Figma', () => {
    const figmaColors = declarations.filter((d) => d.name.startsWith('--color-') && d.value.startsWith('#'))
    expect(figmaColors).toHaveLength(28)
  })

  it('déclare tous les tokens listés dans la page Fondations', () => {
    const listed = [
      ...colorTokens,
      ...aliasTokens,
      ...typeTokens,
      ...spaceTokens,
      ...radiusTokens,
      { token: '--shadow-overlay' },
      { token: '--letter-spacing-overline' },
      { token: '--opacity-disabled' },
    ].map((t) => t.token)
    for (const token of listed) expect(declared, token).toContain(token)
  })

  it('documente chaque token par un commentaire de correspondance Figma', () => {
    const undocumented = declarations.filter((d) => !d.rest.includes('/*')).map((d) => d.name)
    expect(undocumented).toEqual([])
  })

  it("respecte l'échelle typographique du Style guide", () => {
    expect(value('--font-display')).toMatch(/^600 32px\/40px/)
    expect(value('--font-heading')).toMatch(/^600 24px\/32px/)
    expect(value('--font-body')).toMatch(/^400 14px\/20px/)
    expect(value('--font-overline')).toMatch(/^500 10px\/14px/)
  })

  it('reprend les styles texte des écrans (UIT-19)', () => {
    expect(value('--font-hero')).toMatch(/^600 44px\/52px/)
    expect(value('--font-lead')).toMatch(/^400 17px\/21px/)
    expect(value('--font-logo-lg')).toMatch(/^700 22px\/27px/)
    expect(value('--font-label-strong')).toMatch(/^600 13px\/16px/)
    expect(value('--font-body-sm')).toMatch(/^400 13px\/16px/)
    expect(value('--font-micro-medium')).toMatch(/^500 11px\/13px/)
    expect(value('--font-micro-semibold')).toMatch(/^600 11px\/13px/)
  })

  it("redéfinit les interlignes dans le périmètre « auto » des écrans My Leave et Apply (UIT-46)", () => {
    const block = tokensCss.match(/\[data-leading='auto'\]\s*\{([^}]*)\}/)?.[1] ?? ''
    const auto = (name: string) => block.match(new RegExp(`${name}:\\s*([^;]*);`))?.[1]
    expect(auto('--font-heading')).toMatch(/^600 24px\/29px/)
    expect(auto('--font-body')).toMatch(/^400 14px\/17px/)
    expect(auto('--font-body-semibold')).toMatch(/^600 14px\/17px/)
    expect(auto('--font-label')).toMatch(/^500 13px\/16px/)
    expect(auto('--font-caption-medium')).toMatch(/^500 12px\/15px/)
    expect(auto('--font-display')).toMatch(/^600 32px\/39px/)
  })

  it('complète les espacements et les rayons', () => {
    expect(value('--space-10')).toBe('40px')
    expect(value('--space-12')).toBe('48px')
    expect(value('--space-16')).toBe('64px')
    expect(value('--radius-2xs')).toBe('2px')
    expect(value('--radius-xs')).toBe('4px')
    expect(value('--radius-sm-minus')).toBe('6px')
  })

  it('fait pointer les alias sémantiques sur les couleurs Figma', () => {
    expect(value('--color-danger')).toBe('var(--color-status-rejected-fg)')
    expect(value('--color-chart-late')).toBe('var(--color-status-pending-fg)')
    expect(value('--color-scrim')).toBe('color-mix(in srgb, var(--color-text-primary) 45%, transparent)')
    expect(value('--opacity-disabled')).toBe('0.45')
  })
})
