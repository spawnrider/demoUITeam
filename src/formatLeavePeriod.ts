/* Mise en forme des demandes envoyées depuis « Apply for leave » pour le tableau « My applications » (4:111). */

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Période au format du tableau « My applications » : « 28–29 Dec 2026 », « 02 Dec 2026 ». */
export function formatLeavePeriod(startDate: string, endDate: string): string {
  const [startYear, startMonth, startDay] = startDate.split('-')
  const [endYear, endMonth, endDay] = endDate.split('-')
  const end = `${endDay} ${months[Number(endMonth) - 1]} ${endYear}`
  if (startDate === endDate) return end
  if (startYear !== endYear) return `${startDay} ${months[Number(startMonth) - 1]} ${startYear} – ${end}`
  if (startMonth !== endMonth) return `${startDay} ${months[Number(startMonth) - 1]} – ${end}`
  return `${startDay}–${end}`
}
