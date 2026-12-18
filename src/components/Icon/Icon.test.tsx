import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Icon } from './Icon.tsx'
import { iconNames } from './glyphs.tsx'

describe('Icon', () => {
  it('expose les 27 glyphes de la maquette', () => {
    expect(iconNames).toEqual([
      'grid',
      'calendar',
      'calendar-blank',
      'clock',
      'wallet',
      'file',
      'help',
      'chevron-down',
      'search',
      'bell',
      'plus',
      'download',
      'user',
      'users',
      'chart',
      'sliders',
      'calendar-check',
      'check',
      'x',
      'info',
      'warning',
      'paperclip',
      'mail',
      'lock',
      'eye',
      'chevron-left',
      'chevron-right',
      'calendar-empty',
    ])
  })

  it.each(iconNames)('dessine le glyphe %s au trait, en currentColor', (name) => {
    const { container } = render(<Icon name={name} />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', name)
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('fill', 'none')
    expect(svg?.children.length).toBeGreaterThan(0)
  })

  it.each([12, 14, 16, 18, 20, 24] as const)('rend la taille %i px sur une grille 24', (size) => {
    const { container } = render(<Icon name="plus" size={size} />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('width', String(size))
    expect(svg).toHaveAttribute('height', String(size))
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
  })

  it('a 20 px par défaut', () => {
    const { container } = render(<Icon name="grid" />)
    expect(container.querySelector('svg')).toHaveAttribute('width', '20')
  })

  it('est décorative par défaut', () => {
    const { container } = render(<Icon name="search" />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('focusable', 'false')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('porte un nom accessible quand title est fourni', () => {
    render(<Icon name="bell" title="Notifications" />)
    const img = screen.getByRole('img', { name: 'Notifications' })
    expect(img).not.toHaveAttribute('aria-hidden')
  })

  it('ajoute la classe fournie à la classe du module', () => {
    const { container } = render(<Icon name="user" className="extra" />)
    expect(container.querySelector('svg')?.getAttribute('class')).toMatch(/icon.* extra$/)
  })
})
