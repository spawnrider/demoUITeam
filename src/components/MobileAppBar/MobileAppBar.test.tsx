import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MobileAppBar } from './MobileAppBar.tsx'

const user = { name: 'Priya Nair', initials: 'PN' }

describe('MobileAppBar', () => {
  it('rend une bannière avec le titre de l\'écran en titre de niveau 1', () => {
    render(<MobileAppBar title="My leave" user={user} />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'My leave' })).toBeInTheDocument()
  })

  it('affiche la cloche et l\'avatar de l\'utilisateur', () => {
    const onOpen = vi.fn()
    render(<MobileAppBar title="My leave" user={user} hasUnread onOpenNotifications={onOpen} />)
    fireEvent.click(screen.getByRole('button', { name: 'Notifications, unread' }))
    expect(onOpen).toHaveBeenCalledOnce()
    expect(screen.getByRole('img', { name: 'Priya Nair' })).toHaveTextContent('PN')
  })

  it('n\'affiche ni retour ni actions par défaut', () => {
    render(<MobileAppBar title="My leave" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('affiche un bouton retour nommé quand onBack est fourni', () => {
    const onBack = vi.fn()
    render(<MobileAppBar title="Apply for leave" onBack={onBack} />)
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(onBack).toHaveBeenCalledOnce()
  })

  it('accepte un nom accessible traduit pour le retour', () => {
    render(<MobileAppBar title="Demande" onBack={() => {}} backLabel="Retour" />)
    expect(screen.getByRole('button', { name: 'Retour' })).toBeInTheDocument()
  })
})
