import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TextLink } from './TextLink.tsx'

describe('TextLink', () => {
  it('rend un lien avec href', () => {
    render(<TextLink href="/leave">View all</TextLink>)
    expect(screen.getByRole('link', { name: 'View all' })).toHaveAttribute('href', '/leave')
  })

  it('rend un bouton sans href et appelle onClick', () => {
    const onClick = vi.fn()
    render(<TextLink onClick={onClick}>Team calendar</TextLink>)
    const button = screen.getByRole('button', { name: 'Team calendar' })
    expect(button).toHaveAttribute('type', 'button')
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })
})
