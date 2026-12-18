import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { NotificationItem } from './NotificationItem.tsx'

const props = {
  icon: 'check',
  tone: 'success',
  title: 'Leave request submitted',
  body: 'Casual leave, 18–19 Dec, was sent to Rahul Mehta for approval.',
  time: '2 hours ago',
} as const

describe('NotificationItem', () => {
  it('rend un élément de liste avec titre, texte et date', () => {
    render(
      <ul>
        <NotificationItem {...props} dateTime="2026-12-14T08:00" />
      </ul>,
    )
    const item = screen.getByRole('listitem')
    expect(item).toHaveTextContent('Leave request submitted')
    expect(item).toHaveAttribute('data-tone', 'success')
    expect(screen.getByText('2 hours ago').tagName).toBe('TIME')
    expect(screen.queryByRole('img', { name: 'Unread' })).toBeNull()
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('signale une notification non lue', () => {
    render(
      <ul>
        <NotificationItem {...props} unread />
      </ul>,
    )
    expect(screen.getByRole('listitem')).toHaveAttribute('data-unread', 'true')
    expect(screen.getByRole('img', { name: 'Unread' })).toBeInTheDocument()
  })

  it('devient un bouton activable avec `onSelect`', () => {
    const onSelect = vi.fn()
    render(
      <ul>
        <NotificationItem {...props} unread onSelect={onSelect} />
      </ul>,
    )
    const button = screen.getByRole('button', { name: /Leave request submitted/ })
    fireEvent.click(button)
    expect(onSelect).toHaveBeenCalledOnce()
  })
})
