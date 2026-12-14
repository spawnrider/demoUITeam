import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { QuickActionsBar, type QuickActionItem } from './QuickActionsBar.tsx'

const actions: QuickActionItem[] = [
  { id: 'apply', icon: 'plus', title: 'Apply for leave', description: 'Plan time off', href: '#apply' },
  { id: 'payslip', icon: 'download', title: 'Download payslip', description: 'November 2026', href: '#payslip' },
]

describe('QuickActionsBar', () => {
  it('rend une liste nommée avec une entrée par action', () => {
    render(<QuickActionsBar actions={actions} />)
    const list = screen.getByRole('list', { name: 'Quick actions' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(2)
    expect(within(list).getByRole('link', { name: 'Download payslip November 2026' })).toHaveAttribute('href', '#payslip')
  })

  it('accepte un autre nom accessible', () => {
    render(<QuickActionsBar actions={actions} label="Raccourcis" />)
    expect(screen.getByRole('list', { name: 'Raccourcis' })).toBeInTheDocument()
  })
})
