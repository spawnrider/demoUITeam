import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LeaveBalances } from './LeaveBalances.tsx'
import { leaveBalances } from '../../mocks/leaveBalances.ts'

const table = () => screen.getByRole('table', { name: /Leave balances/ })
const bodyRows = () => within(table()).getAllByRole('row').slice(1)
// Le nom de l'employé est repris dans le nom accessible de sa première jauge.
const names = () =>
  bodyRows().map((row) => within(row).getAllByRole('progressbar')[0].getAttribute('aria-label')?.replace('Casual leave balance, ', ''))

describe('LeaveBalances', () => {
  it('compose la sidebar RH, l’en-tête, les filtres et la première page de la maquette', () => {
    render(<LeaveBalances data={leaveBalances} />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Leave' })).toHaveAttribute('aria-current', 'page')

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1, name: 'Leave balances' })).toBeInTheDocument()
    expect(within(main).getByText('Remaining leave for every employee in 2026')).toBeInTheDocument()
    expect(within(main).getByRole('searchbox', { name: 'Search employee' })).toBeInTheDocument()
    expect(within(main).getByRole('combobox', { name: 'Department' })).toHaveDisplayValue('All departments')
    expect(within(main).getByRole('combobox', { name: 'Year' })).toHaveDisplayValue('Year: 2026')

    expect(within(table()).getAllByRole('columnheader').map((cell) => cell.textContent)).toEqual([
      'Employee',
      'Department',
      'Casual',
      'Sick',
      'Earned',
      'Unpaid leave taken',
    ])
    expect(bodyRows()).toHaveLength(8)
    expect(screen.getByText('Showing 1–8 of 62 employees')).toBeInTheDocument()
  })

  it('affiche les soldes restants et signale les soldes faibles', () => {
    render(<LeaveBalances data={leaveBalances} />)
    const meera = bodyRows()[2]
    expect(within(meera).getByRole('progressbar', { name: 'Casual leave balance, Meera Iyer' })).toHaveAttribute(
      'aria-valuetext',
      '6 of 12 days remaining',
    )
    expect(within(meera).getByText('1 days')).toBeInTheDocument()
    const lows = screen.getAllByRole('progressbar').filter((bar) => bar.getAttribute('aria-valuetext')?.endsWith('low balance'))
    expect(lows.map((bar) => bar.getAttribute('aria-label'))).toEqual([
      'Casual leave balance, Sneha Patil',
      'Sick leave balance, Kavya Menon',
      'Sick leave balance, Vikram Shah',
    ])
  })

  it('pagine avec Previous / Next, désactivés aux bornes', () => {
    render(<LeaveBalances data={leaveBalances} />)
    const previous = screen.getByRole('button', { name: 'Previous' })
    const next = screen.getByRole('button', { name: 'Next' })
    expect(previous).toBeDisabled()
    fireEvent.click(next)
    expect(screen.getByText('Showing 9–16 of 62 employees')).toBeInTheDocument()
    expect(names()[0]).not.toBe('Priya Nair')
    for (let page = 0; page < 6; page++) fireEvent.click(next)
    expect(screen.getByText('Showing 57–62 of 62 employees')).toBeInTheDocument()
    expect(bodyRows()).toHaveLength(6)
    expect(next).toBeDisabled()
    fireEvent.click(previous)
    expect(screen.getByText('Showing 49–56 of 62 employees')).toBeInTheDocument()
  })

  it('filtre par nom et par département, et revient à la première page', () => {
    render(<LeaveBalances data={leaveBalances} />)
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search employee' }), { target: { value: 'nAiR' } })
    expect(names()).toEqual(['Priya Nair'])
    expect(screen.getByText('Showing 1–1 of 1 employees')).toBeInTheDocument()

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search employee' }), { target: { value: '' } })
    fireEvent.change(screen.getByRole('combobox', { name: 'Department' }), { target: { value: 'Finance' } })
    const finance = leaveBalances.employees.filter((employee) => employee.department === 'Finance')
    expect(screen.getByText(`Showing 1–8 of ${finance.length} employees`)).toBeInTheDocument()
    for (const row of bodyRows()) expect(within(row).getAllByRole('cell')[1]).toHaveTextContent('Finance')
  })

  it('change d’année : sous-titre et soldes suivent', () => {
    render(<LeaveBalances data={leaveBalances} />)
    fireEvent.change(screen.getByRole('combobox', { name: 'Year' }), { target: { value: '2025' } })
    expect(screen.getByText('Remaining leave for every employee in 2025')).toBeInTheDocument()
    const expected = leaveBalances.employees[0].balances['2025'].remaining.casual
    expect(screen.getByRole('progressbar', { name: 'Casual leave balance, Priya Nair' })).toHaveAttribute(
      'aria-valuetext',
      expect.stringMatching(new RegExp(`^${expected} of 12`)),
    )
  })

  it('affiche un état vide sans pagination quand aucun employé ne correspond', () => {
    render(<LeaveBalances data={leaveBalances} />)
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search employee' }), { target: { value: 'zzz' } })
    expect(screen.getByRole('heading', { name: 'No employees match these filters' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument()
  })

  it('laisse « Export » inerte par défaut (Q8) et le relaie quand un gestionnaire est fourni', () => {
    const { unmount } = render(<LeaveBalances data={leaveBalances} />)
    expect(screen.getByRole('button', { name: 'Export' })).toHaveAttribute('title', 'Non maquetté')
    unmount()
    const onExport = vi.fn()
    render(<LeaveBalances data={leaveBalances} onExport={onExport} />)
    fireEvent.click(screen.getByRole('button', { name: 'Export' }))
    expect(onExport).toHaveBeenCalledOnce()
  })
})
