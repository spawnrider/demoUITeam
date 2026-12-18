import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ApprovalSteps } from './ApprovalSteps.tsx'

const steps = [
  { label: 'Submitted by you', done: true },
  { label: 'Team lead review', done: false },
  { label: 'HR confirmation', done: false },
]

describe('ApprovalSteps', () => {
  it('rend une liste ordonnée nommée', () => {
    render(<ApprovalSteps steps={steps} label="Approval flow" />)
    const list = screen.getByRole('list', { name: 'Approval flow' })
    expect(list.tagName).toBe('OL')
    expect(within(list).getAllByRole('listitem')).toHaveLength(3)
  })

  it('annonce l’état de chaque étape', () => {
    render(<ApprovalSteps steps={steps} />)
    const [first, second] = screen.getAllByRole('listitem')
    expect(within(first).getByRole('img', { name: 'Done' })).toBeInTheDocument()
    expect(first).toHaveAttribute('data-done', 'true')
    expect(within(second).getByRole('img', { name: 'Pending' })).toBeInTheDocument()
    expect(second).not.toHaveAttribute('data-done')
  })
})
