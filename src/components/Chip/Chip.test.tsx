import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Chip } from './Chip.tsx'

describe('Chip', () => {
  it.each([
    ['success', 'On time'],
    ['brand', 'Employee'],
    ['warning', 'Late'],
    ['neutral', 'In progress'],
  ] as const)('rend le ton %s', (tone, label) => {
    render(<Chip tone={tone}>{label}</Chip>)
    expect(screen.getByText(label)).toHaveAttribute('data-tone', tone)
  })

  it.each([
    ['brand', 'semibold'],
    ['success', 'medium'],
    ['warning', 'medium'],
    ['neutral', 'medium'],
  ] as const)('graisse par défaut du ton %s : %s', (tone, weight) => {
    render(<Chip tone={tone}>Label</Chip>)
    expect(screen.getByText('Label')).toHaveAttribute('data-weight', weight)
  })

  it('accepte le ton brand en medium pour les statuts', () => {
    render(
      <Chip tone="brand" weight="medium">
        On leave
      </Chip>,
    )
    expect(screen.getByText('On leave')).toHaveAttribute('data-weight', 'medium')
  })

  it('n’a pas de point, contrairement à StatusBadge', () => {
    const { container } = render(<Chip tone="success">On time</Chip>)
    expect(container.firstElementChild?.children).toHaveLength(0)
  })
})
