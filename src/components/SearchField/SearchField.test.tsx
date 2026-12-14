import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SearchField } from './SearchField.tsx'

describe('SearchField', () => {
  it('est un champ de recherche nommé par son texte indicatif', () => {
    render(<SearchField />)
    const input = screen.getByRole('searchbox', { name: 'Search' })
    expect(input).toHaveAttribute('placeholder', 'Search')
  })

  it('accepte un nom accessible distinct du texte indicatif', () => {
    render(<SearchField placeholder="Search" label="Search requests" />)
    expect(screen.getByRole('searchbox', { name: 'Search requests' })).toBeInTheDocument()
  })

  it('est contrôlé par value et onChange', () => {
    const onChange = vi.fn()
    render(<SearchField value="Annual" onChange={onChange} />)
    const input = screen.getByRole('searchbox')
    expect(input).toHaveValue('Annual')
    fireEvent.change(input, { target: { value: 'Annual leave' } })
    expect(onChange).toHaveBeenCalledOnce()
  })
})
