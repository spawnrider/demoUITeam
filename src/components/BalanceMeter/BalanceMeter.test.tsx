import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BalanceMeter } from './BalanceMeter.tsx'
import { isLowBalance } from './lowBalance.ts'

describe('BalanceMeter', () => {
  it('lit le solde via la barre et masque les chiffres affichés', () => {
    render(<BalanceMeter remaining={8} total={12} label="Casual leave balance" />)
    const bar = screen.getByRole('progressbar', { name: 'Casual leave balance' })
    expect(bar).toHaveAttribute('aria-valuenow', '8')
    expect(bar).toHaveAttribute('aria-valuemax', '12')
    expect(bar).toHaveAttribute('aria-valuetext', '8 of 12 days remaining')
    expect(bar).toHaveAttribute('data-size', 'sm')
    expect(bar).toHaveAttribute('data-tone', 'default')
    expect(screen.getByText('/ 12').parentElement).toHaveAttribute('aria-hidden', 'true')
  })

  it('passe en solde faible sous 25 % du quota (Q8)', () => {
    render(<BalanceMeter remaining={1} total={12} label="Casual leave balance" />)
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('data-tone', 'danger')
    expect(bar).toHaveAttribute('aria-valuetext', '1 of 12 days remaining, low balance')
  })

  it('laisse `low` forcer l’état', () => {
    render(<BalanceMeter remaining={8} total={12} label="Casual leave balance" low />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('data-tone', 'danger')
  })

  it('inclut le seuil de 25 %', () => {
    expect(isLowBalance(1, 12)).toBe(true)
    expect(isLowBalance(2, 8)).toBe(true)
    expect(isLowBalance(3, 8)).toBe(false)
    expect(isLowBalance(8, 12)).toBe(false)
    expect(isLowBalance(0, 0)).toBe(false)
  })
})
