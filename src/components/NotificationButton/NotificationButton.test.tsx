import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { NotificationButton } from './NotificationButton.tsx'

describe('NotificationButton', () => {
  it('est un bouton nommé « Notifications » sans point par défaut', () => {
    render(<NotificationButton />)
    const button = screen.getByRole('button', { name: 'Notifications' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-unread', 'false')
    expect(button.querySelector('span')).toBeNull()
  })

  it('affiche le point et annonce les notifications non lues', () => {
    render(<NotificationButton hasUnread />)
    const button = screen.getByRole('button', { name: 'Notifications, unread' })
    expect(button).toHaveAttribute('data-unread', 'true')
    expect(button.querySelector('span')).toHaveAttribute('aria-hidden', 'true')
  })

  it('accepte des noms accessibles personnalisés', () => {
    const { rerender } = render(<NotificationButton label="Alerts" unreadLabel="New alerts" />)
    expect(screen.getByRole('button', { name: 'Alerts' })).toBeInTheDocument()
    rerender(<NotificationButton label="Alerts" unreadLabel="New alerts" hasUnread />)
    expect(screen.getByRole('button', { name: 'New alerts' })).toBeInTheDocument()
  })

  it('appelle onClick', () => {
    const onClick = vi.fn()
    render(<NotificationButton onClick={onClick} />)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
