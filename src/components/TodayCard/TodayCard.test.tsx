import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TodayCard } from './TodayCard.tsx'
import { formatDuration, workedLabel } from './todayStatus.ts'

const props = { checkInTime: '09:12', workedMinutes: 185, targetMinutes: 480 }

describe('todayStatus', () => {
  it('formate les durées comme la maquette', () => {
    expect(formatDuration(185)).toBe('3h 05m')
    expect(formatDuration(480)).toBe('8h')
    expect(formatDuration(-5)).toBe('0h')
    expect(workedLabel(185, 480)).toBe('3h 05m of 8h worked')
  })
})

describe('TodayCard', () => {
  it('est une région nommée avec l’heure, la pastille et la barre de temps travaillé', () => {
    render(<TodayCard {...props} punctuality="on-time" onCheckOut={() => {}} />)
    const region = screen.getByRole('region', { name: 'Today' })
    expect(within(region).getByText('On time')).toBeInTheDocument()
    expect(within(region).getByText('09:12')).toBeInTheDocument()
    expect(within(region).getByText('3h 05m of 8h worked')).toBeInTheDocument()
    const bar = within(region).getByRole('progressbar', { name: 'Worked today' })
    expect(bar).toHaveAttribute('aria-valuenow', '185')
    expect(bar).toHaveAttribute('aria-valuemax', '480')
  })

  it('appelle onCheckOut depuis « Check out »', () => {
    const onCheckOut = vi.fn()
    render(<TodayCard {...props} onCheckOut={onCheckOut} />)
    fireEvent.click(screen.getByRole('button', { name: 'Check out' }))
    expect(onCheckOut).toHaveBeenCalledOnce()
  })

  it('masque la pastille sans ponctualité', () => {
    render(<TodayCard {...props} onCheckOut={() => {}} />)
    expect(screen.queryByText('On time')).not.toBeInTheDocument()
  })
})
