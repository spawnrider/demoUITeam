import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LeaveChip } from './LeaveChip.tsx'

describe('LeaveChip', () => {
  it('affiche le libellé et porte le type', () => {
    render(<LeaveChip type="sick" label="Kavya M." />)
    const chip = screen.getByText('Kavya M.')
    expect(chip).toHaveAttribute('data-type', 'sick')
    expect(chip).not.toHaveAttribute('data-pending')
  })

  it('signale une demande en attente, visuellement et aux lecteurs d’écran', () => {
    render(<LeaveChip type="casual" label="Rohan K." description="Casual leave" pending />)
    const chip = screen.getByText('Rohan K.', { exact: false })
    expect(chip).toHaveAttribute('data-pending', 'true')
    expect(chip).toHaveTextContent('Rohan K. (Casual leave, pending)')
  })
})
