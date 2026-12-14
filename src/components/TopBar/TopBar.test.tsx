import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TopBar } from './TopBar.tsx'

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
})
