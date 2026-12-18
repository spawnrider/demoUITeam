import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TeamCalendar } from './TeamCalendar.tsx'
import { teamCalendar } from '../../mocks/teamCalendar.ts'

const grid = () => screen.getByRole('grid')
const cell = (date: string) => within(grid().querySelector<HTMLElement>(`[data-date="${date}"]`)!)

describe('TeamCalendar', () => {
  it('compose la sidebar RH (Leave active), la top bar, l’en-tête, la légende et la grille', () => {
    render(<TeamCalendar data={teamCalendar} />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Leave' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByText('HR admin')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1, name: 'Team calendar' })).toBeInTheDocument()
    expect(within(main).getByRole('list', { name: 'Legend' })).toBeInTheDocument()
    expect(within(main).getByText('December 2026')).toBeInTheDocument()
    expect(grid()).toHaveAccessibleName('Team calendar, December 2026')

    expect(cell('2026-12-14').getByText('+1 more')).toBeInTheDocument()
    expect(cell('2026-12-25').getByText('Christmas Day')).toBeInTheDocument()
    expect(cell('2027-01-01').getByText("New Year's Day")).toBeInTheDocument()
    expect(cell('2026-12-22').getByText('Meera I.', { exact: false })).toHaveAttribute('data-pending', 'true')
  })

  it('navigue entre les mois et revient au mois courant avec « Today »', () => {
    render(<TeamCalendar data={teamCalendar} />)
    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    expect(screen.getByText('January 2027')).toBeInTheDocument()
    expect(cell('2027-01-01').getByText("New Year's Day")).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Previous month' }))
    fireEvent.click(screen.getByRole('button', { name: 'Previous month' }))
    expect(screen.getByText('November 2026')).toBeInTheDocument()
    expect(within(grid()).queryByText('Neha J.')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Today' }))
    expect(screen.getByText('December 2026')).toBeInTheDocument()
    expect(within(grid()).getAllByText('Neha J.', { exact: false })).toHaveLength(2)
  })

  it('filtre par département et par type côté client, sans masquer les jours fériés', () => {
    render(<TeamCalendar data={teamCalendar} />)
    fireEvent.change(screen.getByRole('combobox', { name: 'Department' }), { target: { value: 'design' } })
    expect(within(grid()).queryByText('Neha J.', { exact: false })).not.toBeInTheDocument()
    expect(within(grid()).getAllByText('Meera I.', { exact: false })).toHaveLength(3)
    expect(cell('2026-12-14').queryByText('+1 more')).not.toBeInTheDocument()
    expect(cell('2026-12-25').getByText('Christmas Day')).toBeInTheDocument()

    fireEvent.change(screen.getByRole('combobox', { name: 'Leave type' }), { target: { value: 'casual' } })
    expect(within(grid()).queryByText('Meera I.', { exact: false })).not.toBeInTheDocument()
    expect(within(grid()).getAllByText('Priya N.', { exact: false })).toHaveLength(2)
    expect(cell('2026-12-25').getByText('Christmas Day')).toBeInTheDocument()
  })
})
