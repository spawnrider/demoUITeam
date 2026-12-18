import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { EventItem } from './EventItem.tsx'

describe('EventItem', () => {
  it('rend un élément de liste avec la date, le titre et le sous-titre', () => {
    render(
      <ul>
        <EventItem day={18} month="Dec" dateLabel="18 December 2026" title="Casual leave · 2 days" subtitle="Pending approval" />
      </ul>,
    )
    const item = screen.getByRole('listitem')
    expect(item).toHaveTextContent('Casual leave · 2 days')
    expect(item).toHaveTextContent('Pending approval')
    expect(screen.getByRole('img', { name: '18 December 2026' })).toBeInTheDocument()
  })
})
