import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LeavePolicy } from './LeavePolicy.tsx'
import { leavePolicy } from '../../mocks/leavePolicy.ts'

describe('LeavePolicy', () => {
  it('compose la sidebar RH (Leave active), l’en-tête, les onglets, le tableau et les jours fériés', () => {
    render(<LeavePolicy data={leavePolicy} />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Leave' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByText('HR admin')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1, name: 'Leave policy' })).toBeInTheDocument()
    expect(within(main).getByRole('tab', { name: 'Leave types' })).toHaveAttribute('aria-selected', 'true')

    const table = within(main).getByRole('table', { name: 'Leave types' })
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows.map((row) => within(row).getAllByRole('cell').slice(0, 5).map((cell) => cell.textContent))).toEqual([
      ['Casual leave', '12 days', 'Up to 3 days', 'Paid', 'Not required'],
      ['Sick leave', '8 days', 'None', 'Paid', 'After 2 days'],
      ['Earned leave', '18 days', 'Up to 10 days', 'Paid', 'Not required'],
      ['Unpaid leave', 'No limit', 'None', 'Unpaid', 'Not required'],
    ])

    const holidays = within(main).getByRole('region', { name: 'Company holidays 2026' })
    expect(within(holidays).getAllByRole('listitem')).toHaveLength(4)
    expect(within(holidays).getByRole('img', { name: '2 October 2026' })).toHaveTextContent('02Oct')
  })

  it('bascule un type de congé avec son interrupteur', () => {
    const onToggleLeaveType = vi.fn()
    render(<LeavePolicy data={leavePolicy} onToggleLeaveType={onToggleLeaveType} />)
    const sick = screen.getByRole('switch', { name: 'Sick leave active' })
    expect(sick).toHaveAttribute('aria-checked', 'true')

    fireEvent.click(sick)
    expect(sick).toHaveAttribute('aria-checked', 'false')
    expect(onToggleLeaveType).toHaveBeenCalledWith('sick', false)
    expect(screen.getByRole('switch', { name: 'Casual leave active' })).toHaveAttribute('aria-checked', 'true')

    fireEvent.click(sick)
    expect(sick).toHaveAttribute('aria-checked', 'true')
    expect(onToggleLeaveType).toHaveBeenLastCalledWith('sick', true)
  })

  it('affiche les jours fériés puis le circuit d’approbation selon l’onglet, en gardant les bascules', () => {
    render(<LeavePolicy data={leavePolicy} />)
    fireEvent.click(screen.getByRole('switch', { name: 'Earned leave active' }))

    fireEvent.click(screen.getByRole('tab', { name: 'Holidays' }))
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    expect(screen.getByRole('tabpanel', { name: 'Holidays' })).toContainElement(
      screen.getByRole('region', { name: 'Company holidays 2026' }),
    )

    fireEvent.keyDown(screen.getByRole('tab', { name: 'Holidays' }), { key: 'ArrowRight' })
    expect(screen.getByRole('tab', { name: 'Approval flow' })).toHaveAttribute('aria-selected', 'true')
    const steps = within(screen.getByRole('list', { name: 'Approval flow' })).getAllByRole('listitem')
    expect(steps).toHaveLength(3)
    expect(steps[0]).toHaveTextContent('Submitted by employee')
    expect(steps[2]).toHaveTextContent('HR confirmation')

    fireEvent.click(screen.getByRole('tab', { name: 'Leave types' }))
    expect(screen.getByRole('switch', { name: 'Earned leave active' })).toHaveAttribute('aria-checked', 'false')
  })

  it('laisse « Add leave type » et « Add holiday » inertes sans gestionnaire, actifs sinon', () => {
    const { rerender } = render(<LeavePolicy data={leavePolicy} />)
    expect(screen.getByRole('button', { name: 'Add leave type' })).toHaveAttribute('title', 'Non maquetté')
    expect(screen.getByRole('button', { name: 'Add holiday' })).toHaveAttribute('title', 'Non maquetté')

    const onAddLeaveType = vi.fn()
    const onAddHoliday = vi.fn()
    rerender(<LeavePolicy data={leavePolicy} onAddLeaveType={onAddLeaveType} onAddHoliday={onAddHoliday} />)
    fireEvent.click(screen.getByRole('button', { name: 'Add leave type' }))
    fireEvent.click(screen.getByRole('button', { name: 'Add holiday' }))
    expect(onAddLeaveType).toHaveBeenCalledOnce()
    expect(onAddHoliday).toHaveBeenCalledOnce()
    expect(screen.getByRole('button', { name: 'Add holiday' })).not.toHaveAttribute('title')
  })
})
