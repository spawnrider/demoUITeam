// Dates du calendrier au format ISO (`AAAA-MM-JJ`, mois `AAAA-MM`), calculées en UTC pour ne pas
// dépendre du fuseau du navigateur.

const DAY_MS = 86_400_000

export const parseIsoDate = (iso: string) => new Date(`${iso}T00:00:00Z`)

export const toIsoDate = (date: Date) => date.toISOString().slice(0, 10)

export const addDays = (iso: string, days: number) => toIsoDate(new Date(parseIsoDate(iso).getTime() + days * DAY_MS))

/** Mois `AAAA-MM` décalé de `delta` mois. */
export function addMonths(month: string, delta: number) {
  const date = parseIsoDate(`${month}-01`)
  date.setUTCMonth(date.getUTCMonth() + delta)
  return toIsoDate(date).slice(0, 7)
}

/** Jour de la semaine, lundi = 0 … dimanche = 6. */
export const weekdayIndex = (iso: string) => (parseIsoDate(iso).getUTCDay() + 6) % 7

/** Semaines complètes (lundi → dimanche) qui couvrent le mois, jours des mois voisins compris. */
export function monthWeeks(month: string): string[][] {
  const first = `${month}-01`
  const last = addDays(`${addMonths(month, 1)}-01`, -1)
  const start = addDays(first, -weekdayIndex(first))
  const end = addDays(last, 6 - weekdayIndex(last))

  const weeks: string[][] = []
  for (let day = start; day <= end; day = addDays(day, 7)) {
    weeks.push(Array.from({ length: 7 }, (_, index) => addDays(day, index)))
  }
  return weeks
}

/** Toutes les dates d'une période, bornes comprises. */
export function datesBetween(start: string, end: string) {
  const dates: string[] = []
  for (let day = start; day <= end; day = addDays(day, 1)) dates.push(day)
  return dates
}

/** « December 2026 ». */
export const formatMonth = (month: string, locale = 'en-GB') =>
  new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    parseIsoDate(`${month}-01`),
  )

/** « Monday, 14 December 2026 ». */
export const formatFullDate = (iso: string, locale = 'en-GB') =>
  new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parseIsoDate(iso))
