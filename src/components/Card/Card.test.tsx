import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Card } from './Card.tsx'
import { CardHeader } from './CardHeader.tsx'
import { TextLink } from '../TextLink/TextLink.tsx'

describe('Card', () => {
  it('est rembourrée par défaut', () => {
    const { container } = render(<Card>Contenu</Card>)
    const card = container.firstElementChild
    expect(card?.tagName).toBe('SECTION')
    expect(card).toHaveAttribute('data-variant', 'padded')
    expect(card?.className).toMatch(/padded/)
  })

  it('applique la variante à plat', () => {
    const { container } = render(<Card variant="flush">Contenu</Card>)
    expect(container.firstElementChild).toHaveAttribute('data-variant', 'flush')
    expect(container.firstElementChild?.className).toMatch(/flush/)
  })

  it('applique la variante spacieuse', () => {
    const { container } = render(<Card variant="spacious">Contenu</Card>)
    expect(container.firstElementChild).toHaveAttribute('data-variant', 'spacious')
    expect(container.firstElementChild?.className).toMatch(/spacious/)
  })

  it('a le ton default sans option et applique le ton inverse', () => {
    const { container, rerender } = render(<Card>Contenu</Card>)
    expect(container.firstElementChild).toHaveAttribute('data-tone', 'default')
    rerender(
      <Card variant="spacious" tone="inverse">
        Contenu
      </Card>,
    )
    expect(container.firstElementChild).toHaveAttribute('data-tone', 'inverse')
    expect(container.firstElementChild?.className).toMatch(/inverse/)
  })

  it('prend le titre de son en-tête comme nom accessible', () => {
    render(
      <Card aria-labelledby="t">
        <CardHeader title="My requests" titleId="t" />
      </Card>,
    )
    expect(screen.getByRole('region', { name: 'My requests' })).toBeInTheDocument()
  })
})

describe('CardHeader', () => {
  it('affiche le titre en h2 par défaut et l’action', () => {
    render(<CardHeader title="Leave balance" action={<TextLink href="#b">View all</TextLink>} />)
    expect(screen.getByRole('heading', { level: 2, name: 'Leave balance' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View all' })).toHaveAttribute('href', '#b')
  })

  it('accepte un titre de niveau 3', () => {
    render(<CardHeader title="Today" headingLevel={3} />)
    expect(screen.getByRole('heading', { level: 3, name: 'Today' })).toBeInTheDocument()
  })
})
