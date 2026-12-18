import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MonthCalendar, type CalendarEvent } from './MonthCalendar.tsx'
import { addMonths, datesBetween, formatMonth, monthWeeks } from './calendarDates.ts'

const events: CalendarEvent[] = [
  { id: '1', date: '2026-12-14', label: 'Vikram S.', type: 'sick' },
  { id: '2', date: '2026-12-14', label: 'Kavya M.', type: 'casual' },
  { id: '3', date: '2026-12-14', label: 'Arjun P.', type: 'earned' },
  { id: '4', date: '2026-12-17', label: 'Rohan K.', type: 'casual', pending: true },
]

const cell = (date: string) => document.querySelector<HTMLElement>(`[data-date="${date}"]`)!

describe('calendarDates', () => {
  it('couvre le mois en semaines complètes du lundi au dimanche', () => {
    const weeks = monthWeeks('2026-12')
    expect(weeks).toHaveLength(5)
    expect(weeks[0][0]).toBe('2026-11-30')
    expect(weeks[4][6]).toBe('2027-01-03')
  })

  it('change de mois, d’année et formate le libellé', () => {
    expect(addMonths('2026-12', 1)).toBe('2027-01')
    expect(addMonths('2026-01', -1)).toBe('2025-12')
    expect(formatMonth('2026-12')).toBe('December 2026')
    expect(datesBetween('2026-12-30', '2027-01-01')).toEqual(['2026-12-30', '2026-12-31', '2027-01-01'])
  })
})

describe('MonthCalendar', () => {
  it('rend une grille de 7 colonnes avec en-têtes et 5 semaines', () => {
    render(<MonthCalendar month="2026-12" events={events} today="2026-12-14" label="Team calendar" />)
    const grid = screen.getByRole('grid', { name: 'Team calendar' })
    expect(within(grid).getAllByRole('columnheader').map((header) => header.textContent)).toEqual([
      'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun',
    ])
    expect(within(grid).getAllByRole('row')).toHaveLength(6)
    expect(within(grid).getAllByRole('gridcell')).toHaveLength(35)
  })

  it('marque aujourd’hui, les week-ends et les jours hors du mois', () => {
    render(<MonthCalendar month="2026-12" events={events} today="2026-12-14" />)
    expect(cell('2026-12-14')).toHaveAttribute('aria-current', 'date')
    expect(cell('2026-12-14')).toHaveTextContent('Monday, 14 December 2026')
    expect(cell('2026-12-12')).toHaveAttribute('data-muted')
    expect(cell('2026-12-11')).not.toHaveAttribute('data-muted')
    expect(cell('2026-11-30')).toHaveAttribute('data-outside')
  })

  it('limite les puces par jour et résume le reste en « +N more »', () => {
    render(<MonthCalendar month="2026-12" events={events} today="2026-12-14" />)
    const day = within(cell('2026-12-14'))
    expect(day.getByText('Vikram S.')).toBeInTheDocument()
    expect(day.getByText('Kavya M.')).toBeInTheDocument()
    expect(day.queryByText('Arjun P.')).not.toBeInTheDocument()
    expect(day.getByText('+1 more')).toBeInTheDocument()
  })

  it('ne rend qu’une cellule tabulable et déplace le focus au clavier', () => {
    render(<MonthCalendar month="2026-12" events={events} today="2026-12-14" />)
    const grid = screen.getByRole('grid')
    expect(within(grid).getAllByRole('gridcell').filter((item) => item.tabIndex === 0)).toEqual([cell('2026-12-14')])

    cell('2026-12-14').focus()
    fireEvent.keyDown(cell('2026-12-14'), { key: 'ArrowRight' })
    expect(cell('2026-12-15')).toHaveFocus()
    fireEvent.keyDown(cell('2026-12-15'), { key: 'ArrowDown' })
    expect(cell('2026-12-22')).toHaveFocus()
    fireEvent.keyDown(cell('2026-12-22'), { key: 'End' })
    expect(cell('2026-12-27')).toHaveFocus()
    fireEvent.keyDown(cell('2026-12-27'), { key: 'Home' })
    expect(cell('2026-12-21')).toHaveFocus()
    expect(cell('2026-12-21')).toHaveAttribute('tabindex', '0')
    expect(cell('2026-12-14')).toHaveAttribute('tabindex', '-1')
  })

  it('reste dans la grille aux bornes', () => {
    render(<MonthCalendar month="2026-12" events={[]} today="2026-12-01" />)
    cell('2026-12-01').focus()
    fireEvent.keyDown(cell('2026-12-01'), { key: 'ArrowUp' })
    expect(cell('2026-12-01')).toHaveFocus()
  })
})
