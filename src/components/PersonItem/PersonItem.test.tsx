import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PersonItem } from './PersonItem.tsx'

describe('PersonItem', () => {
  it('rend un élément de liste avec nom, type de congé et dates', () => {
    render(
      <ul>
        <PersonItem name="Vikram Shah" initials="VS" leaveType="Sick leave" dateLabel="14–15 Dec" />
      </ul>,
    )
    const item = screen.getByRole('listitem')
    expect(item).toHaveTextContent('Vikram Shah')
    expect(item).toHaveTextContent('Sick leave · 14–15 Dec')
  })

  it('n’annonce pas le nom deux fois : l’avatar est décoratif', () => {
    render(
      <ul>
        <PersonItem name="Vikram Shah" initials="VS" leaveType="Sick leave" dateLabel="14–15 Dec" />
      </ul>,
    )
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('VS').closest('[aria-hidden="true"]')).toBeInTheDocument()
  })
})
