import type { CSSProperties } from 'react'
import { formatMinutes } from './formatMinutes.ts'
import styles from './WeeklyHoursChart.module.css'

export interface WeeklyHoursDay {
  /** Libellé court sous la barre (« Mon »). */
  label: string
  /** Temps travaillé en minutes ; la hauteur de la barre lui est proportionnelle. */
  minutes: number
  /** Arrivée en retard : barre status/pending-fg (25:982) au lieu d'accent/500. */
  late?: boolean
}

export interface WeeklyHoursChartProps {
  days: WeeklyHoursDay[]
  /**
   * Minutes correspondant à une barre pleine hauteur (128 px, hauteur du tracé 150 moins le libellé).
   * Les hauteurs de la maquette (96 à 100 px pour 8h 31m à 9h 07m) donnent 700.
   */
  max: number
  /** Légende du tableau lu par les lecteurs d'écran (« Hours this week »). */
  caption: string
  className?: string
}

/**
 * Graphique « Hours this week » (25:971) : une barre de 36 px par jour, rayon 6, hauteur
 * proportionnelle aux heures, libellé 12 dessous. Les barres sont décoratives : un tableau masqué
 * visuellement porte les valeurs.
 */
export function WeeklyHoursChart({ days, max, caption, className }: WeeklyHoursChartProps) {
  return (
    <div className={className ? `${styles.chart} ${className}` : styles.chart}>
      <div className={styles.plot} aria-hidden="true">
        {days.map((day) => {
          const ratio = max > 0 ? Math.min(day.minutes / max, 1) : 0
          return (
            <div key={day.label} className={styles.day}>
              <div className={styles.track}>
                <div
                  className={styles.bar}
                  data-late={day.late || undefined}
                  style={{ '--bar-ratio': ratio } as CSSProperties}
                />
              </div>
              <span className={styles.label}>{day.label}</span>
            </div>
          )
        })}
      </div>
      <table className={styles.visuallyHidden}>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Hours</th>
          </tr>
        </thead>
        <tbody>
          {days.map((day) => (
            <tr key={day.label}>
              <th scope="row">{day.label}</th>
              <td>
                {formatMinutes(day.minutes)}
                {day.late && ' (late)'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
