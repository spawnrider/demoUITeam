import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppShell } from './AppShell.tsx'

describe('AppShell', () => {
  it('place la sidebar, la top bar et le contenu dans leurs landmarks', () => {
    render(
      <AppShell sidebar={<nav aria-label="Main navigation" />} topbar={<header>Top bar</header>}>
        <h1>Good morning</h1>
      </AppShell>,
    )
    const aside = screen.getByRole('complementary', { name: 'Sidebar' })
    expect(within(aside).getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    expect(screen.getByRole('banner')).toHaveTextContent('Top bar')
    expect(within(screen.getByRole('main')).getByRole('heading', { name: 'Good morning' })).toBeInTheDocument()
  })

  it('ne double pas le landmark de la top bar', () => {
    const { container } = render(
      <AppShell sidebar={null} topbar={<header>Top bar</header>}>
        contenu
      </AppShell>,
    )
    expect(container.querySelectorAll('header')).toHaveLength(1)
  })

  it('accepte un nom pour la sidebar et une classe', () => {
    const { container } = render(
      <AppShell sidebar={null} topbar={null} sidebarLabel="Navigation" className="extra">
        contenu
      </AppShell>,
    )
    expect(screen.getByRole('complementary', { name: 'Navigation' })).toBeInTheDocument()
    expect(container.firstElementChild).toHaveClass('extra')
  })
})
