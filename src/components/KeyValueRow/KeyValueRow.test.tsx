import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { KeyValueRow } from './KeyValueRow.tsx'

describe('KeyValueRow', () => {
  it('rend un terme et sa définition dans la liste', () => {
    render(
      <dl>
        <KeyValueRow label="Leave type" value="Casual leave" />
      </dl>,
    )
    expect(screen.getByRole('term')).toHaveTextContent('Leave type')
    expect(screen.getByRole('definition')).toHaveTextContent('Casual leave')
  })

  it.each(['default', 'strong', 'danger', 'inverse', 'primary'] as const)('expose le ton %s', (tone) => {
    const { container } = render(
      <dl>
        <KeyValueRow label="Balance after" value="6 days" tone={tone} />
      </dl>,
    )
    expect(container.querySelector('dl > div')).toHaveAttribute('data-tone', tone)
  })
})
