import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Chip } from './Chip.tsx'

describe('Chip', () => {
  it.each([
    ['success', 'On time'],
    ['brand', 'Employee'],
  ] as const)('rend le ton %s', (tone, label) => {
    render(<Chip tone={tone}>{label}</Chip>)
    expect(screen.getByText(label)).toHaveAttribute('data-tone', tone)
  })

  it('n’a pas de point, contrairement à StatusBadge', () => {
    const { container } = render(<Chip tone="success">On time</Chip>)
    expect(container.firstElementChild?.children).toHaveLength(0)
  })
})
