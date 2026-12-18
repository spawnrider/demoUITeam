import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { NetPayCard } from './NetPayCard.tsx'

describe('NetPayCard', () => {
  it('affiche l’intitulé, le montant et les lignes clé-valeur inverses', () => {
    render(
      <NetPayCard
        label="Net pay, November"
        amount="₹62,400"
        rows={[
          { label: 'Year to date earned', value: '₹8,58,000' },
          { label: 'Bank account', value: 'HDFC ····4417' },
        ]}
      />,
    )
    const card = screen.getByRole('region', { name: 'Net pay, November' })
    expect(card).toHaveAttribute('data-tone', 'inverse')
    expect(within(card).getByText('₹62,400')).toBeInTheDocument()
    expect(within(card).getByText('Year to date earned').nextSibling).toHaveTextContent('₹8,58,000')
    expect(within(card).getByText('Bank account').nextSibling).toHaveTextContent('HDFC ····4417')
  })
})
