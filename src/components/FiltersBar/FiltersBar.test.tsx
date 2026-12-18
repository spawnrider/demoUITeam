import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FiltersBar } from './FiltersBar.tsx'
import { SearchField } from '../SearchField/SearchField.tsx'
import { Select } from '../Select/Select.tsx'

describe('FiltersBar', () => {
  it('regroupe les filtres sous un nom accessible', () => {
    render(
      <FiltersBar label="Filter employees">
        <SearchField variant="toolbar" placeholder="Search by name or email" />
        <Select size="lg" aria-label="Department" options={[{ value: 'all', label: 'All departments' }]} />
      </FiltersBar>,
    )
    const group = screen.getByRole('group', { name: 'Filter employees' })
    expect(within(group).getByRole('searchbox', { name: 'Search by name or email' })).toBeInTheDocument()
    expect(within(group).getByRole('combobox', { name: 'Department' })).toBeInTheDocument()
  })

  it('transmet la largeur de recherche (300 par défaut)', () => {
    const { rerender } = render(<FiltersBar label="Filters">x</FiltersBar>)
    const group = screen.getByRole('group')
    expect(group.style.getPropertyValue('--filters-bar-search-width')).toBe('300px')
    rerender(
      <FiltersBar label="Filters" searchWidth={280}>
        x
      </FiltersBar>,
    )
    expect(group.style.getPropertyValue('--filters-bar-search-width')).toBe('280px')
  })
})
