import { useCallback, useRef, useState } from 'react'
import type { ToastItem } from './ToastRegion.tsx'

/** File de toasts pour `ToastRegion` : `show` ajoute un toast, `dismiss` le retire. */
export function useToasts() {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const nextId = useRef(0)

  const show = useCallback((toast: Omit<ToastItem, 'id'>) => {
    nextId.current += 1
    const id = `toast-${nextId.current}`
    setToasts((current) => [...current, { ...toast, id }])
    return id
  }, [])

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  return { toasts, show, dismiss }
}
