import { useRef, useState, type KeyboardEvent } from 'react'
import { LeaveChip, type LeaveChipType } from '../LeaveChip/LeaveChip.tsx'
import { addDays, formatFullDate, monthWeeks, parseIsoDate, weekdayIndex } from './calendarDates.ts'
import styles from './MonthCalendar.module.css'

/** Absence ou jour férié sur une journée. */
export interface CalendarEvent {
  id: string
  /** Date ISO `AAAA-MM-JJ`. */
  date: string
  /** Personne (« Neha J. ») ou nom du jour férié. */
  label: string
  type: LeaveChipType
  pending?: boolean
  /** Complément lu par les lecteurs d'écran (« Casual leave »). */
  description?: string
}

export interface MonthCalendarProps {
  /** Mois affiché, `AAAA-MM`. */
  month: string
  /** Événements, dans l'ordre d'affichage au sein d'une journée. */
  events: CalendarEvent[]
  /** Date du jour (`AAAA-MM-JJ`) : pastille 24 brand/600 (10:476). */
  today?: string
  /** Puces visibles par jour avant « +N more » (2 dans la maquette). */
  maxPerDay?: number
  /** Nom accessible de la grille. */
  label?: string
  /** En-têtes de colonnes, du lundi au dimanche. */
  weekdays?: string[]
  /** Libellé du dépassement (Q8 : texte simple, sans popover). */
  moreLabel?: (count: number) => string
  locale?: string
  className?: string
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const KEY_STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }

/**
 * Grille mensuelle (Month grid 10:422) : 7 colonnes du lundi au dimanche, semaines complètes,
 * week-ends et jours hors du mois sur bg/app, puces `LeaveChip` puis « +N more ».
 * `role="grid"` en lecture seule : une seule cellule tabulable, flèches, Début et Fin pour se déplacer.
 */
export function MonthCalendar({
  month,
  events,
  today,
  maxPerDay = 2,
  label = 'Calendar',
  weekdays = WEEKDAYS,
  moreLabel = (count) => `+${count} more`,
  locale = 'en-GB',
  className,
}: MonthCalendarProps) {
  const weeks = monthWeeks(month)
  const days = weeks.flat()
  const gridRef = useRef<HTMLDivElement>(null)
  const [focused, setFocused] = useState<string>()

  // Cellule tabulable : la dernière atteinte au clavier si elle est visible, sinon aujourd'hui, sinon le 1er.
  const fallback = today?.startsWith(month) ? today : `${month}-01`
  const active = focused && days.includes(focused) ? focused : fallback

  const eventsByDate = new Map<string, CalendarEvent[]>()
  for (const event of events) {
    eventsByDate.set(event.date, [...(eventsByDate.get(event.date) ?? []), event])
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let target: string | undefined
    if (event.key in KEY_STEPS) target = addDays(active, KEY_STEPS[event.key])
    else if (event.key === 'Home') target = addDays(active, -weekdayIndex(active))
    else if (event.key === 'End') target = addDays(active, 6 - weekdayIndex(active))
    if (!target || !days.includes(target)) return

    event.preventDefault()
    // Toutes les cellules visibles sont rendues : le focus s'y pose directement, `onFocus` suit.
    gridRef.current?.querySelector<HTMLElement>(`[data-date="${target}"]`)?.focus()
  }

  return (
    <div
      ref={gridRef}
      role="grid"
      aria-label={label}
      aria-readonly="true"
      className={className ? `${styles.grid} ${className}` : styles.grid}
      onKeyDown={handleKeyDown}
    >
      <div role="row" className={styles.weekdays}>
        {weekdays.map((weekday) => (
          <div key={weekday} role="columnheader" className={styles.weekday}>
            {weekday}
          </div>
        ))}
      </div>

      {weeks.map((week) => (
        <div key={week[0]} role="row" className={styles.week}>
          {week.map((date) => {
            const dayEvents = eventsByDate.get(date) ?? []
            const visible = dayEvents.slice(0, maxPerDay)
            const hidden = dayEvents.length - visible.length
            const isToday = date === today
            const outside = !date.startsWith(month)
            const muted = outside || weekdayIndex(date) >= 5

            return (
              <div
                key={date}
                role="gridcell"
                tabIndex={date === active ? 0 : -1}
                aria-current={isToday ? 'date' : undefined}
                className={styles.day}
                data-date={date}
                data-muted={muted || undefined}
                data-outside={outside || undefined}
                onFocus={() => setFocused(date)}
              >
                <span className={isToday ? styles.today : styles.dayNumber} aria-hidden="true">
                  {parseIsoDate(date).getUTCDate()}
                </span>
                <span className={styles.visuallyHidden}>{formatFullDate(date, locale)}</span>
                {visible.map((item) => (
                  <LeaveChip
                    key={item.id}
                    type={item.type}
                    label={item.label}
                    pending={item.pending}
                    description={item.description}
                  />
                ))}
                {hidden > 0 && <span className={styles.more}>{moreLabel(hidden)}</span>}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
