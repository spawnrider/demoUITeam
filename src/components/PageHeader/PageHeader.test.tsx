import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PageHeader } from './PageHeader.tsx'
import { Button } from '../Button/Button.tsx'

describe('PageHeader', () => {
  it('affiche le titre en h1, le sous-titre et les actions', () => {
    render(
      <PageHeader
        title="Good morning, Priya"
        subtitle="Monday, 14 December · Product design"
        actions={<Button iconStart="plus">Apply for leave</Button>}
      />,
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Good morning, Priya' })).toBeInTheDocument()
    expect(screen.getByText('Monday, 14 December · Product design')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Apply for leave' })).toBeInTheDocument()
  })

  it('n’affiche ni sous-titre ni zone d’actions vides', () => {
    const { container } = render(<PageHeader title="Leave" />)
    expect(container.querySelectorAll('p')).toHaveLength(0)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
