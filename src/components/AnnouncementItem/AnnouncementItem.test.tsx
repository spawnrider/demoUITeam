import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AnnouncementItem } from './AnnouncementItem.tsx'

describe('AnnouncementItem', () => {
  it('rend un élément de liste avec titre, date et auteur', () => {
    render(
      <ul>
        <AnnouncementItem title="Office closed on Friday, 25 Dec" postedOn="10 Dec" author="HR" />
      </ul>,
    )
    const item = screen.getByRole('listitem')
    expect(item).toHaveTextContent('Office closed on Friday, 25 Dec')
    expect(item).toHaveTextContent('Posted 10 Dec · HR')
  })
})
