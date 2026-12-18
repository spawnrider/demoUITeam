import { act, fireEvent, render, renderHook, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Toast, TOAST_DURATION } from './Toast.tsx'
import { ToastRegion } from './ToastRegion.tsx'
import { useToasts } from './useToasts.ts'

describe('Toast', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('affiche le titre, la description et un bouton de fermeture nommé', () => {
    const onClose = vi.fn()
    render(<Toast title="Request approved" description="Priya Nair was notified" onClose={onClose} />)
    expect(screen.getByText('Request approved')).toBeInTheDocument()
    expect(screen.getByText('Priya Nair was notified')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('se ferme seul après 5 s', () => {
    const onClose = vi.fn()
    render(<Toast title="Saved" onClose={onClose} />)
    act(() => vi.advanceTimersByTime(TOAST_DURATION - 1))
    expect(onClose).not.toHaveBeenCalled()
    act(() => vi.advanceTimersByTime(1))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('suspend le délai tant que le focus est dans le toast', () => {
    const onClose = vi.fn()
    render(<Toast title="Saved" onClose={onClose} />)
    const button = screen.getByRole('button', { name: 'Dismiss notification' })
    act(() => button.focus())
    act(() => vi.advanceTimersByTime(TOAST_DURATION * 2))
    expect(onClose).not.toHaveBeenCalled()
    act(() => button.blur())
    act(() => vi.advanceTimersByTime(TOAST_DURATION))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('ne se ferme pas seul avec duration={null}', () => {
    const onClose = vi.fn()
    render(<Toast title="Saved" onClose={onClose} duration={null} />)
    act(() => vi.advanceTimersByTime(TOAST_DURATION * 3))
    expect(onClose).not.toHaveBeenCalled()
  })
})

describe('ToastRegion', () => {
  it('est une zone aria-live nommée, présente même vide', () => {
    render(<ToastRegion toasts={[]} onDismiss={() => {}} />)
    const region = screen.getByRole('region', { name: 'Notifications' })
    expect(region).toHaveAttribute('aria-live', 'polite')
    expect(region).toBeEmptyDOMElement()
  })

  it('transmet l’identifiant du toast fermé', () => {
    const onDismiss = vi.fn()
    render(
      <ToastRegion
        toasts={[
          { id: 'a', title: 'First' },
          { id: 'b', title: 'Second' },
        ]}
        onDismiss={onDismiss}
      />,
    )
    fireEvent.click(screen.getAllByRole('button', { name: 'Dismiss notification' })[1])
    expect(onDismiss).toHaveBeenCalledWith('b')
  })
})

describe('useToasts', () => {
  it('ajoute puis retire un toast', () => {
    const { result } = renderHook(() => useToasts())
    let id = ''
    act(() => {
      id = result.current.show({ title: 'Leave request submitted' })
    })
    expect(result.current.toasts).toEqual([{ id, title: 'Leave request submitted' }])
    act(() => result.current.dismiss(id))
    expect(result.current.toasts).toEqual([])
  })
})
