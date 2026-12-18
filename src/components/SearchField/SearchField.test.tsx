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

  it('applique la variante toolbar', () => {
    const { container } = render(<SearchField variant="toolbar" placeholder="Search employee" />)
    const field = container.firstElementChild
    expect(field).toHaveAttribute('data-variant', 'toolbar')
    expect(field?.className).toMatch(/toolbar/)
    expect(screen.getByRole('searchbox', { name: 'Search employee' })).toBeInTheDocument()
  })

  it('garde la variante default de la top bar sans option', () => {
    const { container } = render(<SearchField />)
    expect(container.firstElementChild).toHaveAttribute('data-variant', 'default')
  })
})
