import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProgressBar } from './ProgressBar.tsx'

const fillOf = (bar: HTMLElement) => bar.firstElementChild as HTMLElement

describe('ProgressBar', () => {
  it('expose role progressbar, nom et valeurs ARIA', () => {
    render(<ProgressBar value={8} max={12} label="Casual leave" valueText="8 of 12 days" />)
    const bar = screen.getByRole('progressbar', { name: 'Casual leave' })
    expect(bar).toHaveAttribute('aria-valuenow', '8')
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '12')
    expect(bar).toHaveAttribute('aria-valuetext', '8 of 12 days')
  })

  it('remplit la barre au prorata de value / max', () => {
    render(<ProgressBar value={120} max={480} label="Worked today" />)
    expect(fillOf(screen.getByRole('progressbar'))).toHaveStyle({ width: '25%' })
  })

  it('a un max de 100 par défaut', () => {
    render(<ProgressBar value={40} label="Progression" />)
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
    expect(fillOf(bar)).toHaveStyle({ width: '40%' })
  })

  it.each([
    [-5, '0', '0%'],
    [150, '100', '100%'],
  ])('borne la valeur %i entre 0 et max', (value, now, width) => {
    render(<ProgressBar value={value} label="Progression" />)
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuenow', now)
    expect(fillOf(bar)).toHaveStyle({ width })
  })

  it('reste vide si max vaut 0', () => {
    render(<ProgressBar value={0} max={0} label="Progression" />)
    expect(fillOf(screen.getByRole('progressbar'))).toHaveStyle({ width: '0%' })
  })

  it('est fluide (md) et de ton par défaut sans option', () => {
    render(<ProgressBar value={4} max={12} label="Casual leave" />)
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('data-size', 'md')
    expect(bar).toHaveAttribute('data-tone', 'default')
  })

  it('applique la taille sm et le ton danger', () => {
    render(<ProgressBar value={1} max={12} label="Casual leave" size="sm" tone="danger" />)
    const bar = screen.getByRole('progressbar', { name: 'Casual leave' })
    expect(bar).toHaveAttribute('data-size', 'sm')
    expect(bar).toHaveAttribute('data-tone', 'danger')
    expect(bar.className).toMatch(/sm/)
    expect(bar.className).toMatch(/danger/)
  })
})
