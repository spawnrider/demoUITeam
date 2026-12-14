import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AnnouncementsCard, type Announcement } from './AnnouncementsCard.tsx'

const announcements: Announcement[] = [
  { id: 'a', title: 'Office closed on Friday, 25 Dec', postedOn: '10 Dec', author: 'HR' },
  { id: 'b', title: 'Year-end appraisal forms are open', postedOn: '7 Dec', author: 'HR' },
]

describe('AnnouncementsCard', () => {
  it('est une région nommée par son titre, avec une ligne par annonce', () => {
    render(<AnnouncementsCard announcements={announcements} />)
    const region = screen.getByRole('region', { name: 'Announcements' })
    expect(within(region).getAllByRole('listitem')).toHaveLength(2)
    expect(within(region).getByText('Posted 7 Dec · HR')).toBeInTheDocument()
  })

  it('n’affiche pas de liste vide', () => {
    render(<AnnouncementsCard announcements={[]} />)
    expect(screen.getByRole('heading', { name: 'Announcements' })).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
