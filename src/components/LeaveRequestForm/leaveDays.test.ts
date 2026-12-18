import { describe, expect, it } from 'vitest'
import { countWorkingDays, formatDays, summarizeLeaveRequest } from './leaveDays.ts'
import { companyHolidays, insufficientBalanceDraft, leaveRequestDraft, leaveTypes } from '../../mocks/applyForLeave.ts'

describe('countWorkingDays', () => {
  it('compte les jours du lundi au vendredi, bornes incluses', () => {
    expect(countWorkingDays('2026-12-28', '2026-12-29')).toBe(2)
    expect(countWorkingDays('2026-12-14', '2026-12-20')).toBe(5)
  })

  it('exclut les week-ends et les jours fériés', () => {
    expect(countWorkingDays('2026-12-26', '2026-12-27')).toBe(0)
    expect(countWorkingDays('2026-12-28', '2027-01-08', companyHolidays)).toBe(9)
  })

  it('renvoie 0 pour une période invalide ou incomplète', () => {
    expect(countWorkingDays('2026-12-29', '2026-12-28')).toBe(0)
    expect(countWorkingDays('', '2026-12-28')).toBe(0)
  })
})

describe('summarizeLeaveRequest', () => {
  it('calcule le solde après la demande de la maquette 5:44', () => {
    const summary = summarizeLeaveRequest(leaveRequestDraft, leaveTypes, companyHolidays)
    expect(summary).toMatchObject({ days: 2, balanceAfter: 6, insufficient: false, canSubmit: true })
  })

  it('signale un solde insuffisant (9:424) et bloque l’envoi', () => {
    const summary = summarizeLeaveRequest(insufficientBalanceDraft, leaveTypes, companyHolidays)
    expect(summary).toMatchObject({ days: 9, balanceAfter: -1, insufficient: true, canSubmit: false })
  })

  it('compte une demi-journée seulement sur un jour unique', () => {
    const single = { ...leaveRequestDraft, endDate: leaveRequestDraft.startDate, halfDay: true }
    expect(summarizeLeaveRequest(single, leaveTypes).days).toBe(0.5)
    expect(summarizeLeaveRequest({ ...leaveRequestDraft, halfDay: true }, leaveTypes).days).toBe(2)
  })

  it('n’applique pas de limite au congé sans solde', () => {
    const summary = summarizeLeaveRequest({ ...insufficientBalanceDraft, leaveType: 'unpaid' }, leaveTypes, companyHolidays)
    expect(summary).toMatchObject({ balanceAfter: undefined, insufficient: false, canSubmit: true })
  })
})

describe('formatDays', () => {
  it('accorde l’unité et utilise le signe moins typographique', () => {
    expect(formatDays(2)).toBe('2 days')
    expect(formatDays(1)).toBe('1 day')
    expect(formatDays(0.5)).toBe('0.5 day')
    expect(formatDays(-1)).toBe('−1 day')
    expect(formatDays(0)).toBe('0 days')
  })
})
