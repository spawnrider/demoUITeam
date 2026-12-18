import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Employees } from './Employees.tsx'
import { employees } from '../../mocks/employees.ts'

const table = () => screen.getByRole('table', { name: 'Employees' })
const bodyRows = () => within(table()).getAllByRole('row').slice(1)
const summary = () => within(screen.getByRole('navigation', { name: 'Employees pages' })).getByText(/^Showing/)

describe('Employees', () => {
  it('compose la sidebar RH (Employees active), la top bar, l’en-tête, les filtres et le tableau', () => {
    render(<Employees data={employees} />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Employees' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByText('HR admin')).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: 'Search people' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1, name: 'Employees' })).toBeInTheDocument()
    expect(within(main).getByText('62 people across 6 departments')).toBeInTheDocument()

    const filters = screen.getByRole('group', { name: 'Employee filters' })
    expect(within(filters).getByRole('searchbox', { name: 'Search by name or email' })).toBeInTheDocument()
    expect(within(filters).getByRole('combobox', { name: 'Department' })).toHaveValue('all')
    expect(within(filters).getByRole('combobox', { name: 'Status' })).toHaveValue('all')

    expect(within(table()).getAllByRole('columnheader').map((cell) => cell.textContent)).toEqual([
      'Employee', 'Department', 'Role', 'Manager', 'Casual left', 'Status',
    ])
    expect(bodyRows()).toHaveLength(8)
    const first = within(bodyRows()[0])
    expect(first.getByText('Priya Nair')).toBeInTheDocument()
    expect(first.getByText('priya.nair@orbitlabs.in')).toBeInTheDocument()
    expect(first.getByText('8 days')).toBeInTheDocument()
    expect(first.getByText('Active')).toHaveAttribute('data-tone', 'success')
    expect(within(bodyRows()[4]).getByText('1 day')).toBeInTheDocument()
    expect(within(bodyRows()[5]).getByText('On leave')).toHaveAttribute('data-tone', 'brand')
    expect(within(bodyRows()[7]).getByText('Probation')).toHaveAttribute('data-tone', 'warning')
    expect(summary()).toHaveTextContent('Showing 1–8 of 62 employees')
  })

  it('pagine avec Previous / Next, désactivés aux bornes', () => {
    render(<Employees data={employees} />)
    const previous = screen.getByRole('button', { name: 'Previous' })
    const next = screen.getByRole('button', { name: 'Next' })
    expect(previous).toBeDisabled()

    fireEvent.click(next)
    expect(summary()).toHaveTextContent('Showing 9–16 of 62 employees')
    expect(within(table()).queryByText('Priya Nair')).not.toBeInTheDocument()
    expect(previous).toBeEnabled()

    for (let index = 0; index < 6; index += 1) fireEvent.click(next)
    expect(summary()).toHaveTextContent('Showing 57–62 of 62 employees')
    expect(bodyRows()).toHaveLength(6)
    expect(next).toBeDisabled()

    fireEvent.click(previous)
    expect(summary()).toHaveTextContent('Showing 49–56 of 62 employees')
  })

  it('filtre par nom ou e-mail, par département et par statut, en revenant à la première page', () => {
    render(<Employees data={employees} />)
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))

    const search = screen.getByRole('searchbox', { name: 'Search by name or email' })
    fireEvent.change(search, { target: { value: 'KAVYA' } })
    expect(bodyRows()).toHaveLength(1)
    expect(summary()).toHaveTextContent('Showing 1–1 of 1 employees')

    fireEvent.change(search, { target: { value: 'arjun.d@' } })
    expect(within(bodyRows()[0]).getByText('Arjun Deshmukh')).toBeInTheDocument()

    fireEvent.change(search, { target: { value: '' } })
    fireEvent.change(screen.getByRole('combobox', { name: 'Department' }), { target: { value: 'Finance' } })
    fireEvent.change(screen.getByRole('combobox', { name: 'Status' }), { target: { value: 'probation' } })
    const departments = bodyRows().map((row) => within(row).getAllByRole('cell')[1].textContent)
    expect(departments.length).toBeGreaterThan(0)
    expect(new Set(departments)).toEqual(new Set(['Finance']))
    bodyRows().forEach((row) => expect(within(row).getByText('Probation')).toBeInTheDocument())
    expect(within(table()).getByText('Neha Joshi')).toBeInTheDocument()
    // Le sous-titre décrit l'effectif complet, pas le résultat filtré.
    expect(screen.getByText('62 people across 6 departments')).toBeInTheDocument()
  })

  it('affiche un état vide sans pagination quand aucun employé ne correspond', () => {
    render(<Employees data={employees} />)
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search by name or email' }), {
      target: { value: 'zzz' },
    })
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    expect(screen.getByText('No employees found')).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Employees pages' })).not.toBeInTheDocument()
  })

  it('laisse Export et Add employee inertes sans gestionnaire, et les appelle sinon', () => {
    const { unmount } = render(<Employees data={employees} />)
    expect(screen.getByRole('button', { name: 'Export' })).toHaveAttribute('title', 'Non maquetté')
    expect(screen.getByRole('button', { name: 'Add employee' })).toHaveAttribute('title', 'Non maquetté')
    unmount()

    const onExport = vi.fn()
    const onAddEmployee = vi.fn()
    render(<Employees data={employees} onExport={onExport} onAddEmployee={onAddEmployee} />)
    fireEvent.click(screen.getByRole('button', { name: 'Export' }))
    fireEvent.click(screen.getByRole('button', { name: 'Add employee' }))
    expect(onExport).toHaveBeenCalledOnce()
    expect(onAddEmployee).toHaveBeenCalledOnce()
    expect(screen.getByRole('button', { name: 'Export' })).not.toHaveAttribute('title')
  })
})
