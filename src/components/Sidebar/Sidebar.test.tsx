import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Sidebar } from './Sidebar.tsx'
import { employeeFooterItems, employeeNavItems } from './employeeNav.ts'
import { hrFooterItems, hrNavItems, hrUser } from './hrNav.ts'

const user = { name: 'Priya Nair', role: 'Product designer', initials: 'PN' }

describe('Sidebar', () => {
  it('expose une navigation nommée', () => {
    render(<Sidebar items={employeeNavItems} user={user} />)
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
  })

  it('liste les entrées du groupe Menu dans l\'ordre', () => {
    render(<Sidebar items={employeeNavItems} footerItems={employeeFooterItems} user={user} />)
    const menu = screen.getByRole('list', { name: 'Menu' })
    const links = within(menu).getAllByRole('link')
    expect(links.map((link) => link.textContent)).toEqual([
      'Dashboard',
      'My Leave',
      'Attendance',
      'Payslips',
      'Documents',
    ])
    expect(screen.getByRole('link', { name: 'Help and support' })).toHaveAttribute('href', '#/help')
  })

  it.each(employeeNavItems.map((item) => [item.id, item.label]))(
    'marque %s comme page courante',
    (id, label) => {
      render(<Sidebar items={employeeNavItems} footerItems={employeeFooterItems} active={id} user={user} />)
      const current = screen.getAllByRole('link').filter((link) => link.getAttribute('aria-current') === 'page')
      expect(current).toHaveLength(1)
      expect(current[0]).toHaveAccessibleName(label)
    },
  )

  it('accepte d\'autres entrées (variante HR)', () => {
    render(
      <Sidebar
        items={[
          { id: 'dashboard', icon: 'grid', label: 'Dashboard', href: '/' },
          { id: 'employees', icon: 'user', label: 'Employees', href: '/employees' },
        ]}
        active="employees"
        user={user}
      />,
    )
    expect(screen.getByRole('link', { name: 'Employees' })).toHaveAttribute('aria-current', 'page')
    expect(screen.queryByRole('link', { name: 'Help and support' })).toBeNull()
  })

  it('affiche le logo et le profil, cliquable avec onUserClick', () => {
    const onUserClick = vi.fn()
    render(<Sidebar items={employeeNavItems} user={user} onUserClick={onUserClick} />)
    expect(screen.getByText('Cadence')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Priya Nair Product designer' }))
    expect(onUserClick).toHaveBeenCalledOnce()
  })

  it('variante HR : 7 entrées, Leave courante', () => {
    render(<Sidebar items={hrNavItems} footerItems={hrFooterItems} active="leave" user={hrUser} />)
    const links = within(screen.getByRole('list', { name: 'Menu' })).getAllByRole('link')
    expect(links.map((link) => link.textContent)).toEqual([
      'Dashboard',
      'Employees',
      'Attendance',
      'Leave',
      'Payroll',
      'Reports',
      'Settings',
    ])
    expect(screen.getByRole('link', { name: 'Leave' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Leave' })).toHaveAttribute('href', '#/hr/leave')
    expect(screen.getByText('Anita Rao')).toBeInTheDocument()
  })
})
