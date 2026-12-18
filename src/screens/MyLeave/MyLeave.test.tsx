import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MyLeave } from './MyLeave.tsx'
import { leaveSubmittedToast, myLeave, myLeaveEmpty } from '../../mocks/myLeave.ts'

const applicationsTable = () => {
  const card = screen.getByRole('region', { name: 'My applications' })
  return { card, table: within(card).queryByRole('table') }
}

describe('MyLeave', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('compose la sidebar (My Leave active), l’en-tête, les soldes et les deux cartes', () => {
    render(<MyLeave data={myLeave} />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'My Leave' })).toHaveAttribute('aria-current', 'page')

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1, name: 'My leave' })).toBeInTheDocument()
    for (const name of ['Casual leave', 'Sick leave', 'Earned leave', 'Unpaid leave']) {
      expect(within(main).getByRole('group', { name })).toBeInTheDocument()
    }
    // 3 barres « used » ; le congé sans solde n'en a pas (4:87).
    expect(within(main).getAllByRole('progressbar')).toHaveLength(3)
    expect(within(main).getByText('4 of 12 days used')).toBeInTheDocument()
    expect(within(screen.getByRole('group', { name: 'Unpaid leave' })).getByText('No yearly limit')).toBeInTheDocument()

    expect(within(applicationsTable().table!).getAllByRole('row')).toHaveLength(6)
    expect(within(screen.getByRole('region', { name: 'Upcoming' })).getAllByRole('listitem')).toHaveLength(3)
  })

  it('filtre les demandes par statut côté client', () => {
    render(<MyLeave data={myLeave} />)
    const filter = screen.getByRole('combobox', { name: 'Filter by status' })
    expect(filter).toHaveValue('all')

    fireEvent.change(filter, { target: { value: 'approved' } })
    let rows = within(applicationsTable().table!).getAllByRole('row').slice(1)
    expect(rows).toHaveLength(2)
    for (const row of rows) expect(within(row).getByText('Approved')).toBeInTheDocument()

    fireEvent.change(filter, { target: { value: 'rejected' } })
    rows = within(applicationsTable().table!).getAllByRole('row').slice(1)
    expect(rows).toHaveLength(1)
    expect(within(rows[0]).getByText('12 Sep 2026')).toBeInTheDocument()

    fireEvent.change(filter, { target: { value: 'all' } })
    expect(within(applicationsTable().table!).getAllByRole('row')).toHaveLength(6)
  })

  it('affiche l’état vide sans filtre et relaie les deux boutons « Apply for leave »', () => {
    const onApplyForLeave = vi.fn()
    render(<MyLeave data={myLeaveEmpty} onApplyForLeave={onApplyForLeave} />)
    const { card, table } = applicationsTable()
    expect(table).toBeNull()
    expect(within(card).queryByRole('combobox')).toBeNull()
    expect(within(card).getByRole('heading', { name: 'No applications yet' })).toBeInTheDocument()
    expect(screen.getAllByRole('progressbar')).toHaveLength(3)
    expect(screen.getByText('0 of 12 days used')).toBeInTheDocument()

    const buttons = screen.getAllByRole('button', { name: 'Apply for leave' })
    expect(buttons).toHaveLength(2)
    for (const button of buttons) fireEvent.click(button)
    expect(onApplyForLeave).toHaveBeenCalledTimes(2)
  })

  it('affiche les squelettes pendant le chargement', () => {
    render(<MyLeave data={myLeave} loading />)
    expect(screen.queryByRole('combobox')).toBeNull()
    expect(screen.queryByRole('table')).toBeNull()
    expect(screen.queryByText('Christmas Day')).toBeNull()
    expect(screen.getByRole('status')).toHaveTextContent('Loading My applications')
    for (const name of ['My applications', 'Upcoming']) {
      expect(screen.getByRole('region', { name })).toHaveAttribute('aria-busy', 'true')
    }
    expect(screen.getByRole('group', { name: 'Casual leave' })).toHaveAttribute('aria-busy', 'true')
  })

  it('affiche le toast de succès, fermé par × ou après 5 s', () => {
    vi.useFakeTimers()
    const onDismissToast = vi.fn()
    render(<MyLeave data={myLeave} toasts={[leaveSubmittedToast]} onDismissToast={onDismissToast} />)
    const region = screen.getByRole('region', { name: 'Notifications' })
    expect(within(region).getByText('Leave request submitted')).toBeInTheDocument()
    expect(within(region).getByText('Sent to Rahul Mehta for approval')).toBeInTheDocument()

    fireEvent.click(within(region).getByRole('button', { name: 'Dismiss notification' }))
    expect(onDismissToast).toHaveBeenCalledWith('leave-submitted')

    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(onDismissToast).toHaveBeenCalledTimes(2)
  })

  it('ouvre les notifications depuis la cloche ; « Mark all as read » efface le point (26:1112, Q9)', () => {
    render(<MyLeave data={myLeave} />)
    const bell = screen.getByRole('button', { name: 'Notifications, unread' })
    // jsdom ne déplace pas le focus au clic : on reproduit celui du navigateur.
    bell.focus()
    fireEvent.click(bell)

    const dialog = screen.getByRole('dialog', { name: 'Notifications' })
    expect(within(dialog).getAllByRole('listitem')).toHaveLength(6)
    expect(within(dialog).getByRole('tab', { name: /Unread/ })).toHaveTextContent('2')

    fireEvent.click(within(dialog).getByRole('tab', { name: /Unread/ }))
    expect(within(screen.getByRole('tabpanel')).getAllByRole('listitem')).toHaveLength(2)

    fireEvent.click(within(dialog).getByRole('button', { name: 'Mark all as read' }))
    expect(within(dialog).getByRole('tab', { name: /Unread/ })).toHaveTextContent(/^Unread$/)

    fireEvent.keyDown(dialog, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
    const readBell = screen.getByRole('button', { name: 'Notifications' })
    expect(readBell).toHaveAttribute('data-unread', 'false')
    expect(readBell).toHaveFocus()
  })
})
