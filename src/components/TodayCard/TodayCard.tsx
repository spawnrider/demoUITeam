import { useId, type MouseEventHandler } from 'react'
import { Button } from '../Button/Button.tsx'
import { Card } from '../Card/Card.tsx'
import { CardHeader } from '../Card/CardHeader.tsx'
import { Chip } from '../Chip/Chip.tsx'
import { ProgressBar } from '../ProgressBar/ProgressBar.tsx'
import { punctualityLabels, workedLabel, type TodayPunctuality } from './todayStatus.ts'
import styles from './TodayCard.module.css'

export interface TodayCardProps {
  /** Heure de pointage affichée (« 09:12 », 24:850). */
  checkInTime: string
  /** Temps travaillé aujourd'hui, en minutes. */
  workedMinutes: number
  /** Objectif de la journée, en minutes (480 = 8h). */
  targetMinutes: number
  /** Pastille de l'en-tête (« On time » 24:847) ; sans valeur, pas de pastille. */
  punctuality?: TodayPunctuality
  /** Bouton « Check out » (24:855). */
  onCheckOut: MouseEventHandler<HTMLButtonElement>
  /** Titre de la carte. */
  title?: string
  className?: string
}

/** Carte « Today » (24:844) : heure de pointage, barre de temps travaillé et bouton « Check out ». */
export function TodayCard({
  checkInTime,
  workedMinutes,
  targetMinutes,
  punctuality,
  onCheckOut,
  title = 'Today',
  className,
}: TodayCardProps) {
  const titleId = useId()
  const worked = workedLabel(workedMinutes, targetMinutes)

  return (
    <Card aria-labelledby={titleId} className={className}>
      <CardHeader
        title={title}
        titleId={titleId}
        action={punctuality && <Chip tone="success">{punctualityLabels[punctuality]}</Chip>}
      />
      <p className={styles.time}>
        <span className={styles.clock}>{checkInTime}</span>{' '}
        <span className={styles.status}>checked in</span>
      </p>
      <ProgressBar value={workedMinutes} max={targetMinutes} label="Worked today" valueText={worked} />
      <p className={styles.worked}>{worked}</p>
      <Button fullWidth onClick={onCheckOut}>
        Check out
      </Button>
    </Card>
  )
}
