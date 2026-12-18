// Mise en forme des demandes de l'écran HR / All leave requests (6:338).
import { formatLeavePeriod } from '../../formatLeavePeriod.ts'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const dayMonth = (date: string) => {
  const [, month, day] = date.split('-')
  return `${day} ${months[Number(month) - 1]}`
}

/** Période courte du tableau 6:442 : « 28–29 Dec », « 14 Dec », « 30 Dec – 02 Jan ». */
export function formatShortPeriod(start: string, end: string): string {
  if (start === end) return dayMonth(start)
  if (start.slice(0, 7) === end.slice(0, 7)) return `${start.slice(8)}–${dayMonth(end)}`
  return `${dayMonth(start)} – ${dayMonth(end)}`
}

/** Période complète du panneau 6:559 : « 28–29 Dec 2026 ». */
export const formatFullPeriod = formatLeavePeriod

/** Date du panneau 6:565 : « 10 Dec 2026 ». */
export const formatDate = (date: string) => formatLeavePeriod(date, date)

/** Nombre de jours : « 1 day », « 2 days ». */
export const formatDays = (days: number) => `${days} ${days === 1 ? 'day' : 'days'}`
