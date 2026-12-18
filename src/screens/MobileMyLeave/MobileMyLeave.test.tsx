import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MobileMyLeave } from './MobileMyLeave.tsx'
import { myLeave } from '../../mocks/myLeave.ts'

describe('MobileMyLeave', () => {
  it('compose les soldes, les 4 dernières demandes et la barre d’onglets de la maquette 17:484', () => {
    render(<MobileMyLeave data={myLeave} />)
    expect(screen.getByRole('heading', { level: 1, name: 'My leave' })).toBeInTheDocument()

    const casual = screen.getByRole('group', { name: 'Casual leave' })
    expect(casual).toHaveTextContent('8left')
    expect(within(casual).getByRole('progressbar')).toHaveAttribute('aria-valuetext', '4 of 12 days used')
    const unpaid = screen.getByRole('group', { name: 'Unpaid leave' })
    expect(unpaid).toHaveTextContent('2takenNo limit')
    expect(within(unpaid).queryByRole('progressbar')).not.toBeInTheDocument()

    const list = within(screen.getByRole('region', { name: 'My applications' })).getByRole('list')
    const items = within(list).getAllByRole('listitem')
    expect(items).toHaveLength(4)
    expect(items[0]).toHaveTextContent('Casual leave')
    expect(items[0]).toHaveTextContent('18–19 Dec 2026 · 2 days')
    expect(items[3]).toHaveTextContent('12 Sep 2026 · 1 day')

    const tabs = screen.getByRole('navigation')
    expect(within(tabs).getByRole('link', { name: 'Leave' })).toHaveAttribute('aria-current', 'page')
    expect(within(tabs).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#/dashboard')
    expect(within(tabs).getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '#/profile')
  })

  it('déclenche Apply for leave, View all et la cloche', () => {
    const onApplyForLeave = vi.fn()
    const onViewAll = vi.fn()
    const onOpenNotifications = vi.fn()
    render(
      <MobileMyLeave
        data={myLeave}
        onApplyForLeave={onApplyForLeave}
        onViewAll={onViewAll}
        onOpenNotifications={onOpenNotifications}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Apply for leave' }))
    fireEvent.click(screen.getByRole('button', { name: 'View all' }))
    fireEvent.click(screen.getByRole('button', { name: /notifications/i }))
    expect(onApplyForLeave).toHaveBeenCalledOnce()
    expect(onViewAll).toHaveBeenCalledOnce()
    expect(onOpenNotifications).toHaveBeenCalledOnce()
  })

  it('masque « View all » sans gestionnaire', () => {
    render(<MobileMyLeave data={myLeave} />)
    expect(screen.queryByText('View all')).not.toBeInTheDocument()
  })
})
