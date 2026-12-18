import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { WeeklyHoursChart } from './WeeklyHoursChart.tsx'
import { formatMinutes } from './formatMinutes.ts'

const days = [
  { label: 'Mon', minutes: 523 },
  { label: 'Thu', minutes: 511, late: true },
  { label: 'Fri', minutes: 900 },
]

describe('WeeklyHoursChart', () => {
  it('formate les minutes en heures et minutes', () => {
    expect(formatMinutes(523)).toBe('8h 43m')
    expect(formatMinutes(540)).toBe('9h 00m')
  })

  it('expose les valeurs dans un tableau nommé, retard compris', () => {
    render(<WeeklyHoursChart days={days} max={700} caption="Hours this week" />)
    const table = screen.getByRole('table', { name: 'Hours this week' })
    expect(within(table).getByRole('row', { name: 'Mon 8h 43m' })).toBeInTheDocument()
    expect(within(table).getByRole('row', { name: 'Thu 8h 31m (late)' })).toBeInTheDocument()
  })

  it('dimensionne les barres selon minutes / max, plafonné à 1, et marque le retard', () => {
    const { container } = render(<WeeklyHoursChart days={days} max={700} caption="Hours this week" />)
    const bars = container.querySelectorAll<HTMLElement>('[aria-hidden="true"] [style]')
    expect(bars).toHaveLength(3)
    expect(Number(bars[0].style.getPropertyValue('--bar-ratio'))).toBeCloseTo(523 / 700)
    expect(bars[1]).toHaveAttribute('data-late', 'true')
    expect(bars[2].style.getPropertyValue('--bar-ratio')).toBe('1')
  })
})
