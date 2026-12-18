import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ActionBar } from './ActionBar.tsx'
import { Button } from '../Button/Button.tsx'

describe('ActionBar', () => {
  it('rend l\'action principale passée', () => {
    render(
      <ActionBar>
        <Button size="lg" fullWidth>
          Submit request
        </Button>
      </ActionBar>,
    )
    expect(screen.getByRole('button', { name: 'Submit request' })).toHaveAttribute('data-size', 'lg')
  })
})
