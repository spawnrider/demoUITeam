import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ApplicationCard } from './ApplicationCard.tsx'

describe('ApplicationCard', () => {
  it('rend un élément de liste avec type, dates, durée et statut', () => {
    render(
      <ul>
        <ApplicationCard leaveType="Casual leave" dateLabel="18–19 Dec 2026" durationLabel="2 days" status="pending" />
      </ul>,
    )
    const item = screen.getByRole('listitem')
    expect(item).toHaveTextContent('Casual leave')
    expect(item).toHaveTextContent('18–19 Dec 2026 · 2 days')
    expect(item.querySelector('[data-status="pending"]')).toHaveTextContent('Pending')
  })

  it('accepte un libellé de statut traduit', () => {
    render(
      <ul>
        <ApplicationCard
          leaveType="Sick leave"
          dateLabel="02 Dec 2026"
          durationLabel="1 day"
          status="approved"
          statusLabel="Approuvée"
        />
      </ul>,
    )
    expect(screen.getByText('Approuvée')).toBeInTheDocument()
  })
})
