import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Payslips } from './Payslips.tsx'
import { payslips } from '../../mocks/payslips.ts'

describe('Payslips', () => {
  it('compose la sidebar, l’en-tête, les deux cartes et l’historique de la maquette', () => {
    render(<Payslips data={payslips} />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Payslips' })).toHaveAttribute('aria-current', 'page')

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1, name: 'Payslips' })).toBeInTheDocument()
    expect(within(main).getByText('Your salary slips, available as PDF')).toBeInTheDocument()
    expect(within(main).getByRole('combobox', { name: 'Year' })).toHaveValue('2026')

    expect(within(main).getByRole('region', { name: 'November 2026' })).toBeInTheDocument()
    const netPay = within(main).getByRole('region', { name: 'Net pay, November' })
    expect(within(netPay).getByText('₹62,400')).toBeInTheDocument()
    expect(within(netPay).getByText('₹1,17,920')).toBeInTheDocument()
  })

  it('affiche l’historique avec le net calculé', () => {
    render(<Payslips data={payslips} />)
    const history = screen.getByRole('region', { name: 'History' })
    const rows = within(history).getAllByRole('row')
    expect(rows).toHaveLength(5)
    expect(within(rows[0]).getAllByRole('columnheader').map((cell) => cell.textContent)).toEqual([
      'Month',
      'Gross',
      'Deductions',
      'Net pay',
      'Paid on',
      'Download',
    ])
    const august = within(history).getByRole('row', { name: /August 2026/ })
    expect(within(august).getAllByRole('cell').map((cell) => cell.textContent).slice(0, 5)).toEqual([
      'August 2026',
      '₹78,000',
      '₹16,100',
      '₹61,900',
      '31 Aug 2026',
    ])
  })

  it('relaie les téléchargements quand des gestionnaires sont fournis', () => {
    const onDownloadAll = vi.fn()
    const onDownloadPayslip = vi.fn()
    render(<Payslips data={payslips} onDownloadAll={onDownloadAll} onDownloadPayslip={onDownloadPayslip} />)
    fireEvent.click(screen.getByRole('button', { name: 'Download all' }))
    fireEvent.click(screen.getByRole('button', { name: 'Download PDF' }))
    fireEvent.click(screen.getByRole('button', { name: 'Download September 2026 payslip' }))
    expect(onDownloadAll).toHaveBeenCalledOnce()
    expect(onDownloadPayslip.mock.calls).toEqual([['2026-11'], ['2026-09']])
  })

  it('laisse les téléchargements inertes par défaut (Q8)', () => {
    render(<Payslips data={payslips} />)
    for (const name of ['Download all', 'Download PDF', 'Download October 2026 payslip']) {
      expect(screen.getByRole('button', { name })).toHaveAttribute('title', 'Non maquetté')
    }
  })

  it('filtre l’historique par année côté client', () => {
    const data = {
      ...payslips,
      history: [...payslips.history, { id: '2025-12', period: '2025-12', gross: 75000, deductions: 15000, paidOn: '2025-12-31' }],
    }
    render(<Payslips data={data} />)
    const history = screen.getByRole('region', { name: 'History' })
    expect(within(history).queryByText('December 2025')).not.toBeInTheDocument()
    fireEvent.change(screen.getByRole('combobox', { name: 'Year' }), { target: { value: '2025' } })
    expect(within(history).getByText('December 2025')).toBeInTheDocument()
    expect(within(history).queryByText('October 2026')).not.toBeInTheDocument()
  })
})
