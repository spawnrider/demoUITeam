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
