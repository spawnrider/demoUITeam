import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Attendance } from './Attendance.tsx'
import { attendance } from '../../mocks/attendance.ts'

describe('Attendance', () => {
  it("affiche l'en-tête, les 4 statistiques et l'entrée Attendance active", () => {
    render(<Attendance data={attendance} />)
    expect(screen.getByRole('heading', { level: 1, name: 'Attendance' })).toBeInTheDocument()
    expect(screen.getByText('10 working days so far this month')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Present' })).toHaveTextContent('9 days')
    expect(screen.getByRole('group', { name: 'Average hours' })).toHaveTextContent('8h 55m')
    expect(screen.getByRole('link', { name: 'Attendance' })).toHaveAttribute('aria-current', 'page')
  })

  it('liste les 9 jours du Daily log avec leur statut', () => {
    render(<Attendance data={attendance} />)
    const table = screen.getByRole('table', { name: 'Daily log' })
    const rows = within(table).getAllByRole('row')
    expect(rows).toHaveLength(10)
    expect(rows[1]).toHaveTextContent('Mon, 14 Dec09:12——In progress')
    expect(rows[3]).toHaveTextContent('Late')
    expect(rows[7]).toHaveTextContent('On leave')
  })

  it('remonte le mois choisi', () => {
    const onMonthChange = vi.fn()
    render(<Attendance data={attendance} onMonthChange={onMonthChange} />)
    const select = screen.getByRole('combobox', { name: 'Month' })
    expect(select).toHaveValue('2026-12')
    fireEvent.change(select, { target: { value: '2026-11' } })
    expect(onMonthChange).toHaveBeenCalledWith('2026-11')
  })

  it('laisse « Regularise » inerte sans gestionnaire, et l’appelle sinon', () => {
    const { rerender } = render(<Attendance data={attendance} />)
    expect(screen.getByRole('button', { name: 'Regularise' })).toHaveAttribute('title', 'Non maquetté')

    const onRegularise = vi.fn()
    rerender(<Attendance data={attendance} onRegularise={onRegularise} />)
    const button = screen.getByRole('button', { name: 'Regularise' })
    expect(button).not.toHaveAttribute('title')
    fireEvent.click(button)
    expect(onRegularise).toHaveBeenCalledOnce()
  })

  it('montre la semaine et sa note', () => {
    render(<Attendance data={attendance} />)
    const week = screen.getByRole('region', { name: 'Hours this week' })
    expect(within(week).getByText('7–11 Dec · 44h 24m total')).toBeInTheDocument()
    expect(within(week).getByRole('table', { name: 'Hours this week' })).toBeInTheDocument()
    expect(within(week).getByRole('status')).toHaveTextContent('You are on track.')
  })

  it('affiche les squelettes en chargement', () => {
    render(<Attendance data={attendance} loading />)
    expect(screen.queryByRole('table', { name: 'Daily log' })).toBeNull()
    expect(screen.getByRole('group', { name: 'Present' })).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByText('Loading Daily log')).toBeInTheDocument()
  })
})
