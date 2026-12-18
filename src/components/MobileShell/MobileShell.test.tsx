import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MobileShell } from './MobileShell.tsx'
import { ActionBar } from '../ActionBar/ActionBar.tsx'
import { Button } from '../Button/Button.tsx'
import { MobileAppBar } from '../MobileAppBar/MobileAppBar.tsx'
import { MobileTabBar } from '../MobileTabBar/MobileTabBar.tsx'
import { employeeMobileNavItems } from '../MobileTabBar/employeeMobileNav.ts'

describe('MobileShell', () => {
  it('place la barre du haut, le contenu dans <main> et la barre d\'onglets', () => {
    render(
      <MobileShell
        appBar={<MobileAppBar title="My leave" />}
        bottomBar={<MobileTabBar items={employeeMobileNavItems} active="leave" />}
      >
        <p>Contenu</p>
      </MobileShell>,
    )
    expect(screen.getByRole('banner')).toHaveTextContent('My leave')
    expect(screen.getByRole('main')).toHaveTextContent('Contenu')
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
  })

  it('accepte une barre d\'action à la place des onglets', () => {
    render(
      <MobileShell
        appBar={<MobileAppBar title="Apply for leave" onBack={() => {}} />}
        bottomBar={
          <ActionBar>
            <Button fullWidth>Submit request</Button>
          </ActionBar>
        }
      >
        <p>Formulaire</p>
      </MobileShell>,
    )
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Submit request' })).toBeInTheDocument()
  })

  it('pose l\'interligne automatique des écrans mobiles', () => {
    const { container } = render(
      <MobileShell appBar={<MobileAppBar title="My leave" />}>
        <p>Contenu</p>
      </MobileShell>,
    )
    expect(container.firstElementChild).toHaveAttribute('data-leading', 'auto')
  })
})
