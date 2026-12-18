/* Données mockées de l'écran Payslips (25:989), sans backend. Montants en roupies. */
import type { PayslipsData } from '../screens/Payslips/Payslips.tsx'
import { user } from './dashboard.ts'
import { employeeNotifications } from './notifications.ts'

export const payslips: PayslipsData = {
  user,
  hasUnreadNotifications: true,
  notifications: employeeNotifications,
  /** Bulletin du mois (25:1072, 25:1112). */
  latest: {
    id: '2026-11',
    period: '2026-11',
    paidOn: '2026-11-30',
    earnings: [
      { label: 'Basic salary', amount: 39000 },
      { label: 'House rent allowance', amount: 15600 },
      { label: 'Special allowance', amount: 23400 },
    ],
    deductions: [
      { label: 'Provident fund', amount: 4680 },
      { label: 'Professional tax', amount: 200 },
      { label: 'Income tax (TDS)', amount: 10720 },
    ],
  },
  yearToDateEarned: 858000,
  taxDeductedSoFar: 117920,
  bankAccount: 'HDFC ····4417',
  /** Historique 25:1125, du plus récent au plus ancien. */
  history: [
    { id: '2026-10', period: '2026-10', gross: 78000, deductions: 15600, paidOn: '2026-10-31' },
    { id: '2026-09', period: '2026-09', gross: 78000, deductions: 15600, paidOn: '2026-09-30' },
    { id: '2026-08', period: '2026-08', gross: 78000, deductions: 16100, paidOn: '2026-08-31' },
    { id: '2026-07', period: '2026-07', gross: 78000, deductions: 15600, paidOn: '2026-07-31' },
  ],
}
