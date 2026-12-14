/* Logique d'état de la carte Today (24:844), isolée du rendu (Q4).
 * Seul l'état « pointé, à l'heure » est dessiné : les autres (avant pointage, après check-out,
 * en retard, journée dépassée) restent à préciser et n'ont pas de rendu dédié. */

/** Ponctualité du pointage ; seule « On time » (24:847) est dessinée. */
export type TodayPunctuality = 'on-time'

export const punctualityLabels: Record<TodayPunctuality, string> = {
  'on-time': 'On time',
}

/** Durée au format de la maquette : « 3h 05m », « 8h ». */
export function formatDuration(totalMinutes: number): string {
  const minutes = Math.max(0, Math.round(totalMinutes))
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60

  if (rest === 0) return `${hours}h`
  return `${hours}h ${String(rest).padStart(2, '0')}m`
}

/** Légende sous la barre (24:854) : « 3h 05m of 8h worked ». */
export function workedLabel(workedMinutes: number, targetMinutes: number): string {
  return `${formatDuration(workedMinutes)} of ${formatDuration(targetMinutes)} worked`
}
