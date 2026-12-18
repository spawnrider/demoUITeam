// Règles de calcul du formulaire de demande (Q5 de UIT-18), sans dépendance de date.

/** Type de congé proposé dans le formulaire. `remaining` absent : pas de limite de solde (Unpaid leave). */
export interface LeaveTypeOption {
  id: string
  label: string
  remaining?: number
}

/** Saisie du formulaire 5:103. Dates au format ISO `AAAA-MM-JJ`. */
export interface LeaveRequestDraft {
  leaveType: string
  startDate: string
  endDate: string
  halfDay: boolean
  reason: string
  /** Nom de la pièce jointe simulée (Q5 : aucun envoi). */
  attachment?: string
}

export interface LeaveRequestSummary {
  leaveType?: LeaveTypeOption
  /** Jours ouvrés demandés (0.5 pour une demi-journée). */
  days: number
  /** La demi-journée n'est possible que sur un seul jour. */
  halfDayAvailable: boolean
  /** Période valide : deux dates, fin postérieure ou égale au début. */
  validRange: boolean
  /** Solde après la demande ; absent sans limite de solde. */
  balanceAfter?: number
  /** Solde après la demande négatif : erreur 9:424, envoi désactivé. */
  insufficient: boolean
  canSubmit: boolean
}

const DAY_MS = 86_400_000

function parseIsoDate(value: string): number | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined
  const time = Date.parse(`${value}T00:00:00Z`)
  return Number.isNaN(time) ? undefined : time
}

/** Jours du lundi au vendredi entre deux dates incluses, moins les jours fériés. */
export function countWorkingDays(startDate: string, endDate: string, holidays: readonly string[] = []): number {
  const start = parseIsoDate(startDate)
  const end = parseIsoDate(endDate)
  if (start === undefined || end === undefined || end < start) return 0
  const closed = new Set(holidays)
  let days = 0
  for (let time = start; time <= end; time += DAY_MS) {
    const weekday = new Date(time).getUTCDay()
    if (weekday !== 0 && weekday !== 6 && !closed.has(new Date(time).toISOString().slice(0, 10))) days += 1
  }
  return days
}

export function summarizeLeaveRequest(
  draft: LeaveRequestDraft,
  leaveTypes: readonly LeaveTypeOption[],
  holidays: readonly string[] = [],
): LeaveRequestSummary {
  const leaveType = leaveTypes.find((type) => type.id === draft.leaveType)
  const start = parseIsoDate(draft.startDate)
  const end = parseIsoDate(draft.endDate)
  const validRange = start !== undefined && end !== undefined && end >= start
  const halfDayAvailable = validRange && start === end
  const workingDays = countWorkingDays(draft.startDate, draft.endDate, holidays)
  const days = draft.halfDay && halfDayAvailable && workingDays > 0 ? 0.5 : workingDays
  const balanceAfter = leaveType?.remaining === undefined ? undefined : leaveType.remaining - days
  const insufficient = balanceAfter !== undefined && balanceAfter < 0

  return {
    leaveType,
    days,
    halfDayAvailable,
    validRange,
    balanceAfter,
    insufficient,
    canSubmit: leaveType !== undefined && days > 0 && !insufficient,
  }
}

/** « 1 day », « 2 days », « 0.5 day », « −1 day » (signe moins typographique, 9:540). */
export function formatDays(days: number): string {
  const unit = days !== 0 && Math.abs(days) <= 1 ? 'day' : 'days'
  return `${days < 0 ? '−' : ''}${Math.abs(days)} ${unit}`
}
