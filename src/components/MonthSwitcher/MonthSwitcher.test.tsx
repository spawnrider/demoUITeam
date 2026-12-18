import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MonthSwitcher } from './MonthSwitcher.tsx'

describe('MonthSwitcher', () => {
  it('affiche le mois et relaie les trois actions', () => {
    const onPrevious = vi.fn()
    const onNext = vi.fn()
    const onToday = vi.fn()
    render(<MonthSwitcher month="December 2026" onPrevious={onPrevious} onNext={onNext} onToday={onToday} />)

    expect(screen.getByText('December 2026')).toHaveAttribute('aria-live', 'polite')
    fireEvent.click(screen.getByRole('button', { name: 'Previous month' }))
    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    fireEvent.click(screen.getByRole('button', { name: 'Today' }))
    expect(onPrevious).toHaveBeenCalledOnce()
    expect(onNext).toHaveBeenCalledOnce()
    expect(onToday).toHaveBeenCalledOnce()
  })
})
