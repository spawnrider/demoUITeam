// Formats des montants et des dates des bulletins (25:989) : roupie sans décimale, groupement indien
// (« ₹8,58,000 »), dates en anglais britannique (« 30 Nov 2026 », « November 2026 »).

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const monthYear = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const monthOnly = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' })

/** « ₹62,400 » */
export function formatInr(amount: number): string {
  return inr.format(amount)
}

/** Date ISO `2026-11-30` → « 30 Nov 2026 ». */
export function formatPayDate(isoDate: string): string {
  return shortDate.format(new Date(isoDate))
}

/** Période `2026-11` → « November 2026 ». */
export function formatPeriod(period: string): string {
  return monthYear.format(new Date(`${period}-01`))
}

/** Période `2026-11` → « November ». */
export function formatPeriodMonth(period: string): string {
  return monthOnly.format(new Date(`${period}-01`))
}
