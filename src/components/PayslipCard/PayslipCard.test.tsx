import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { PayslipCard } from './PayslipCard.tsx'
import { formatInr, formatPayDate, formatPeriod, formatPeriodMonth } from './formatPay.ts'

const earnings = [
  { label: 'Basic salary', amount: 39000 },
  { label: 'House rent allowance', amount: 15600 },
  { label: 'Special allowance', amount: 23400 },
]
const deductions = [
  { label: 'Provident fund', amount: 4680 },
  { label: 'Professional tax', amount: 200 },
  { label: 'Income tax (TDS)', amount: 10720 },
]

describe('PayslipCard', () => {
  it('affiche le mois, la date de paiement et les deux colonnes avec leur total', () => {
    render(<PayslipCard month="November 2026" paidOn="30 Nov 2026" earnings={earnings} deductions={deductions} />)
    const card = screen.getByRole('region', { name: 'November 2026' })
    expect(within(card).getByText('Paid on 30 Nov 2026')).toBeInTheDocument()

    const earningsGroup = within(card).getByRole('group', { name: 'Earnings' })
    expect(within(earningsGroup).getByText('House rent allowance').nextSibling).toHaveTextContent('₹15,600')
    expect(within(earningsGroup).getByText('Total').closest('div')).toHaveTextContent('Total₹78,000')

    const deductionsGroup = within(card).getByRole('group', { name: 'Deductions' })
    expect(within(deductionsGroup).getByText('Total').closest('div')).toHaveTextContent('Total₹15,600')
  })

  it('relaie le téléchargement du PDF', () => {
    const onDownload = vi.fn()
    render(<PayslipCard month="November 2026" paidOn="30 Nov 2026" earnings={earnings} deductions={deductions} onDownload={onDownload} />)
    const button = screen.getByRole('button', { name: 'Download PDF' })
    expect(button).not.toHaveAttribute('title')
    fireEvent.click(button)
    expect(onDownload).toHaveBeenCalledOnce()
  })

  it('signale le bouton inerte sans gestionnaire (Q8)', () => {
    render(<PayslipCard month="November 2026" paidOn="30 Nov 2026" earnings={earnings} deductions={deductions} />)
    expect(screen.getByRole('button', { name: 'Download PDF' })).toHaveAttribute('title', 'Non maquetté')
  })
})

describe('formatPay', () => {
  it('formate les montants en roupies et les dates en anglais britannique', () => {
    expect(formatInr(858000)).toBe('₹8,58,000')
    expect(formatInr(200)).toBe('₹200')
    expect(formatPayDate('2026-11-30')).toBe('30 Nov 2026')
    expect(formatPeriod('2026-09')).toBe('September 2026')
    expect(formatPeriodMonth('2026-11')).toBe('November')
  })
})
