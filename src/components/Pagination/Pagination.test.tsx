import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Pagination } from './Pagination.tsx'

const base = { total: 62, unit: 'employees' }

describe('Pagination', () => {
  it('affiche le résumé dans une navigation nommée', () => {
    render(<Pagination {...base} from={1} to={8} onPrevious={() => {}} onNext={() => {}} />)
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument()
    expect(screen.getByText('Showing 1–8 of 62 employees')).toBeInTheDocument()
  })

  it('appelle onPrevious et onNext', () => {
    const onPrevious = vi.fn()
    const onNext = vi.fn()
    render(<Pagination {...base} from={9} to={16} onPrevious={onPrevious} onNext={onNext} />)
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(onPrevious).toHaveBeenCalledOnce()
    expect(onNext).toHaveBeenCalledOnce()
  })

  it('désactive Previous sur la première page et Next sur la dernière', () => {
    const { rerender } = render(<Pagination {...base} from={1} to={8} onPrevious={() => {}} onNext={() => {}} />)
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled()
    rerender(<Pagination {...base} from={57} to={62} onPrevious={() => {}} onNext={() => {}} />)
    expect(screen.getByRole('button', { name: 'Previous' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled()
  })
})
