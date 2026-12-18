import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TopBar } from './TopBar.tsx'
import { employeeNotifications } from '../../mocks/notifications.ts'

const user = { name: 'Priya Nair', initials: 'PN' }

describe('TopBar', () => {
  it('affiche la recherche, le rôle, la cloche et l’utilisateur', () => {
    render(<TopBar role="Employee" user={user} />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('search')).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: 'Search' })).toBeInTheDocument()
    expect(screen.getByText('Employee')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Notifications' })).toBeInTheDocument()
    expect(screen.getByText('Priya Nair')).toBeInTheDocument()
  })

  it('annonce les notifications non lues', () => {
    render(<TopBar role="Employee" user={user} hasUnread />)
    expect(screen.getByRole('button', { name: 'Notifications, unread' })).toBeInTheDocument()
  })

  it('appelle onSearch avec la saisie à la validation', () => {
    const onSearch = vi.fn()
    render(<TopBar role="Employee" user={user} onSearch={onSearch} />)
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'congés' } })
    fireEvent.submit(screen.getByRole('search'))
    expect(onSearch).toHaveBeenCalledWith('congés')
  })

  it('appelle onOpenNotifications au clic sur la cloche', () => {
    const onOpenNotifications = vi.fn()
    render(<TopBar role="Employee" user={user} onOpenNotifications={onOpenNotifications} />)
    fireEvent.click(screen.getByRole('button', { name: 'Notifications' }))
    expect(onOpenNotifications).toHaveBeenCalledOnce()
  })

  it('ouvre NotificationsPanel à la cloche quand des notifications sont fournies', () => {
    const onOpenNotifications = vi.fn()
    render(
      <TopBar role="Employee" user={user} notifications={employeeNotifications} onOpenNotifications={onOpenNotifications} />,
    )
    expect(screen.queryByRole('dialog')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Notifications, unread' }))
    expect(onOpenNotifications).toHaveBeenCalledOnce()
    expect(screen.getByRole('dialog', { name: 'Notifications' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('déduit le point des notifications : il disparaît quand la dernière non lue est lue', () => {
    render(<TopBar role="Employee" user={user} notifications={employeeNotifications.slice(0, 1)} />)
    fireEvent.click(screen.getByRole('button', { name: 'Notifications, unread' }))
    const dialog = screen.getByRole('dialog')
    fireEvent.click(within(dialog).getByRole('button', { name: /Leave request submitted/ }))
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    expect(screen.getByRole('button', { name: 'Notifications' })).toHaveAttribute('data-unread', 'false')
  })

  it('ignore hasUnread quand des notifications sont fournies', () => {
    const read = employeeNotifications.map((notification) => ({ ...notification, unread: false }))
    render(<TopBar role="Employee" user={user} hasUnread notifications={read} />)
    expect(screen.getByRole('button', { name: 'Notifications' })).toBeInTheDocument()
  })
})

