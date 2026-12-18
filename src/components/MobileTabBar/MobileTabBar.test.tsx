import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MobileTabBar } from './MobileTabBar.tsx'
import { employeeMobileNavItems } from './employeeMobileNav.ts'

describe('MobileTabBar', () => {
  it('expose une navigation nommée avec les 4 onglets dans l\'ordre', () => {
    render(<MobileTabBar items={employeeMobileNavItems} />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    const links = within(nav).getAllByRole('link')
    expect(links.map((link) => link.textContent)).toEqual(['Home', 'Leave', 'Attendance', 'Profile'])
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#/dashboard',
      '#/leave',
      '#/attendance',
      '#/profile',
    ])
  })

  it.each(employeeMobileNavItems.map((item) => [item.id, item.label]))(
    'marque %s comme page courante',
    (id, label) => {
      render(<MobileTabBar items={employeeMobileNavItems} active={id} />)
      const current = screen.getAllByRole('link').filter((link) => link.getAttribute('aria-current') === 'page')
      expect(current).toHaveLength(1)
      expect(current[0]).toHaveAccessibleName(label)
    },
  )

  it('n\'a aucune page courante sans `active`', () => {
    render(<MobileTabBar items={employeeMobileNavItems} />)
    expect(screen.getAllByRole('link').some((link) => link.hasAttribute('aria-current'))).toBe(false)
  })

  it('accepte un nom accessible traduit', () => {
    render(<MobileTabBar items={employeeMobileNavItems} label="Navigation principale" />)
    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument()
  })
})
