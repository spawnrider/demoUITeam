import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { employeeNotifications } from '../../mocks/notifications.ts'
import { NotificationsPanel } from './NotificationsPanel.tsx'

const props = {
  open: true,
  onClose: () => {},
  notifications: employeeNotifications,
  onMarkAllRead: () => {},
}

describe('NotificationsPanel', () => {
  it('liste les 6 notifications dans le tiroir « Notifications », onglet All sélectionné', () => {
    render(<NotificationsPanel {...props} />)
    const dialog = screen.getByRole('dialog', { name: 'Notifications' })
    expect(within(dialog).getByRole('tab', { name: 'All' })).toHaveAttribute('aria-selected', 'true')
    expect(within(dialog).getByRole('tab', { name: 'Unread, 2' })).toHaveAttribute('aria-selected', 'false')
    expect(within(dialog).getAllByRole('listitem')).toHaveLength(6)
    expect(within(dialog).getAllByRole('img', { name: 'Unread' })).toHaveLength(2)
  })

  it('filtre les non lues avec l’onglet Unread', () => {
    const onFilterChange = vi.fn()
    render(<NotificationsPanel {...props} onFilterChange={onFilterChange} />)
    fireEvent.click(screen.getByRole('tab', { name: 'Unread, 2' }))
    expect(onFilterChange).toHaveBeenCalledWith('unread')
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent('Leave request submitted')
    expect(items[1]).toHaveTextContent('Payslip available')
  })

  it('marque une notification non lue au clic, les lues ne sont pas activables', () => {
    const onSelect = vi.fn()
    render(<NotificationsPanel {...props} onSelect={onSelect} />)
    const [first, , third] = screen.getAllByRole('listitem')
    if (!first || !third) throw new Error('notifications absentes')
    fireEvent.click(within(first).getByRole('button'))
    expect(onSelect).toHaveBeenCalledWith('request-submitted')
    expect(within(third).queryByRole('button')).toBeNull()
  })

  it('appelle onMarkAllRead depuis le pied', () => {
    const onMarkAllRead = vi.fn()
    render(<NotificationsPanel {...props} onMarkAllRead={onMarkAllRead} />)
    fireEvent.click(screen.getByRole('button', { name: 'Mark all as read' }))
    expect(onMarkAllRead).toHaveBeenCalledOnce()
  })

  it('masque le compteur et affiche un message quand tout est lu', () => {
    render(
      <NotificationsPanel
        {...props}
        defaultFilter="unread"
        notifications={employeeNotifications.map((item) => ({ ...item, unread: false }))}
      />,
    )
    expect(screen.getByRole('tab', { name: 'Unread' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.queryByRole('listitem')).toBeNull()
    expect(screen.getByText('No unread notifications.')).toBeInTheDocument()
  })

  it('se ferme par le bouton ×', () => {
    const onClose = vi.fn()
    render(<NotificationsPanel {...props} onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledOnce()
  })
})
