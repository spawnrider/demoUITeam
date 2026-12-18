import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CalendarLegend } from './CalendarLegend.tsx'

describe('CalendarLegend', () => {
  it('liste les types puis la mention', () => {
    render(
      <CalendarLegend
        items={[
          { type: 'casual', label: 'Casual' },
          { type: 'holiday', label: 'Holiday' },
        ]}
        note="Dashed = pending"
      />,
    )
    const list = screen.getByRole('list', { name: 'Legend' })
    expect(within(list).getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Casual', 'Holiday'])
    expect(screen.getByText('Dashed = pending')).toBeInTheDocument()
  })
})
