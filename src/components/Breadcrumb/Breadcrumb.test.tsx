import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Breadcrumb } from './Breadcrumb.tsx'

describe('Breadcrumb', () => {
  const items = [{ label: 'My leave', href: '#/leave' }, { label: 'Apply for leave' }]

  it('expose une navigation nommée avec une liste ordonnée', () => {
    render(<Breadcrumb items={items} />)
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(within(nav).getAllByRole('listitem')).toHaveLength(2)
  })

  it('rend les parents en liens et marque la page courante', () => {
    render(<Breadcrumb items={items} />)
    expect(screen.getByRole('link', { name: 'My leave' })).toHaveAttribute('href', '#/leave')
    expect(screen.queryByRole('link', { name: 'Apply for leave' })).toBeNull()
    expect(screen.getByText('Apply for leave')).toHaveAttribute('aria-current', 'page')
  })

  it('masque les séparateurs aux technologies d’assistance', () => {
    render(<Breadcrumb items={items} />)
    expect(screen.getByText('/')).toHaveAttribute('aria-hidden', 'true')
  })
})
