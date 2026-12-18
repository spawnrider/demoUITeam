import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Drawer } from './Drawer.tsx'

function WithOpener({ onClose = () => {} }: { onClose?: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open
      </button>
      <Drawer
        open={open}
        title="Notifications"
        onClose={() => {
          setOpen(false)
          onClose()
        }}
        footer={<button type="button">Mark all as read</button>}
      >
        <button type="button">First action</button>
      </Drawer>
    </>
  )
}

describe('Drawer', () => {
  it('ne rend rien fermé', () => {
    render(
      <Drawer open={false} title="Notifications" onClose={() => {}}>
        Content
      </Drawer>,
    )
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('rend un dialogue modal nommé par son titre, focalisé à l’ouverture', () => {
    render(
      <Drawer open title="Notifications" onClose={() => {}}>
        Content
      </Drawer>,
    )
    const dialog = screen.getByRole('dialog', { name: 'Notifications' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByRole('heading', { level: 2, name: 'Notifications' })).toBeInTheDocument()
    expect(dialog).toHaveFocus()
  })

  it('se ferme par ×, Échap et clic sur le voile', () => {
    const onClose = vi.fn()
    const { baseElement } = render(
      <Drawer open title="Notifications" onClose={onClose}>
        Content
      </Drawer>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    const scrim = baseElement.querySelector('[aria-hidden="true"]')
    if (!scrim) throw new Error('voile absent')
    fireEvent.click(scrim)
    expect(onClose).toHaveBeenCalledTimes(3)
  })

  it('piège le focus entre le premier et le dernier élément focalisable', () => {
    render(<WithOpener />)
    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const close = screen.getByRole('button', { name: 'Close' })
    const last = screen.getByRole('button', { name: 'Mark all as read' })

    last.focus()
    fireEvent.keyDown(last, { key: 'Tab' })
    expect(close).toHaveFocus()

    fireEvent.keyDown(close, { key: 'Tab', shiftKey: true })
    expect(last).toHaveFocus()
  })

  it('rend le focus à l’élément d’origine à la fermeture', () => {
    const onClose = vi.fn()
    render(<WithOpener onClose={onClose} />)
    const opener = screen.getByRole('button', { name: 'Open' })
    opener.focus()
    fireEvent.click(opener)
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalledOnce()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(opener).toHaveFocus()
  })
})
