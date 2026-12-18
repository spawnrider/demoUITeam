import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PageHeader } from './PageHeader.tsx'
import { Breadcrumb } from '../Breadcrumb/Breadcrumb.tsx'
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

  it('affiche le fil d’Ariane avant le titre', () => {
    render(
      <PageHeader
        title="Apply for leave"
        breadcrumb={<Breadcrumb items={[{ label: 'My leave', href: '#/leave' }, { label: 'Apply for leave' }]} />}
      />,
    )
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    const heading = screen.getByRole('heading', { level: 1, name: 'Apply for leave' })
    expect(nav.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('accepte plusieurs actions', () => {
    render(
      <PageHeader
        title="Attendance"
        actions={
          <>
            <Button variant="secondary">Export</Button>
            <Button iconStart="plus">Add employee</Button>
          </>
        }
      />,
    )
    expect(screen.getAllByRole('button')).toHaveLength(2)
  })
})
