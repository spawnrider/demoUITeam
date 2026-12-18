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

  it('rend le contenu défilant atteignable au clavier', () => {
    render(
      <AppShell sidebar={null} topbar={null}>
        contenu sans contrôle
      </AppShell>,
    )
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '0')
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

  it("active l'interligne auto sur la top bar et le contenu, pas sur la sidebar", () => {
    const { container, rerender } = render(
      <AppShell sidebar={null} topbar={<header>Top bar</header>}>
        contenu
      </AppShell>,
    )
    expect(container.querySelector('[data-leading]')).toBeNull()
    rerender(
      <AppShell sidebar={null} topbar={<header>Top bar</header>} leading="auto">
        contenu
      </AppShell>,
    )
    const scope = container.querySelector('[data-leading="auto"]')
    expect(scope).toContainElement(screen.getByRole('banner'))
    expect(scope).toContainElement(screen.getByRole('main'))
    expect(scope).not.toContainElement(screen.getByRole('complementary'))
  })
})
