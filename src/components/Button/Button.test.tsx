import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button.tsx'

describe('Button', () => {
  it('est un bouton primaire de type button par défaut', () => {
    render(<Button>Apply for leave</Button>)
    const button = screen.getByRole('button', { name: 'Apply for leave' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-variant', 'primary')
  })

  it.each(['primary', 'secondary', 'danger'] as const)('applique la variante %s', (variant) => {
    render(<Button variant={variant}>Action</Button>)
    const button = screen.getByRole('button', { name: 'Action' })
    expect(button).toHaveAttribute('data-variant', variant)
    expect(button.className).toMatch(new RegExp(variant))
  })

  it('est de taille md par défaut', () => {
    render(<Button>Action</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('data-size', 'md')
  })

  it.each(['sm', 'lg'] as const)('applique la taille %s', (size) => {
    render(<Button size={size}>Action</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('data-size', size)
    expect(button.className).toMatch(new RegExp(size))
  })

  it('réduit l’icône à 14 px en taille sm', () => {
    render(
      <Button size="sm" iconStart="check">
        Approve
      </Button>,
    )
    const svg = screen.getByRole('button', { name: 'Approve' }).firstElementChild
    expect(svg).toHaveAttribute('data-icon', 'check')
    expect(svg).toHaveAttribute('width', '14')
  })

  it('désactivé : n’appelle pas onClick', () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Submit request
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Submit request' })
    expect(button).toBeDisabled()
    fireEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('transmet le type submit', () => {
    render(<Button type="submit">Envoyer</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
  })

  it('affiche une icône décorative de 16 px avant le libellé', () => {
    render(<Button iconStart="plus">Apply for leave</Button>)
    const button = screen.getByRole('button', { name: 'Apply for leave' })
    const svg = button.firstElementChild
    expect(svg).toHaveAttribute('data-icon', 'plus')
    expect(svg).toHaveAttribute('width', '16')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('occupe toute la largeur avec fullWidth', () => {
    render(<Button fullWidth>Check out</Button>)
    expect(screen.getByRole('button').className).toMatch(/fullWidth/)
  })

  it('appelle onClick', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Check out</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('est atteignable au clavier', () => {
    render(<Button>Check out</Button>)
    const button = screen.getByRole('button')
    button.focus()
    expect(button).toHaveFocus()
  })
})
