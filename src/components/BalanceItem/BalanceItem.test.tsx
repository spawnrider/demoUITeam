import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BalanceItem } from './BalanceItem.tsx'

describe('BalanceItem', () => {
  it('affiche le libellé et le restant sur le total', () => {
    render(<BalanceItem label="Casual leave" remaining={8} total={12} />)
    expect(screen.getByText('Casual leave')).toBeInTheDocument()
    expect(screen.getByText('8 of 12 days')).toBeInTheDocument()
  })

  it('montre les jours pris dans la barre par défaut, comme la maquette (Q3)', () => {
    render(<BalanceItem label="Casual leave" remaining={8} total={12} />)
    const bar = screen.getByRole('progressbar', { name: 'Casual leave, used' })
    expect(bar).toHaveAttribute('aria-valuenow', '4')
    expect(bar).toHaveAttribute('aria-valuemax', '12')
    expect(bar).toHaveAttribute('aria-valuetext', '4 of 12 days used')
  })

  it('peut montrer le restant dans la barre', () => {
    render(<BalanceItem label="Sick leave" remaining={5} total={8} bar="remaining" />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '5')
  })

  it('accepte une valeur « used » explicite', () => {
    render(<BalanceItem label="Earned leave" remaining={14} total={18} used={3} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '3')
  })
})
