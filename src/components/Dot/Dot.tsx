import styles from './Dot.module.css'

/** Tons pleins : statistiques 25:819 (approved, pending, accent, brand), non lu 26:1296 (brand). */
export type DotSolidTone = 'brand' | 'accent' | 'approved' | 'pending' | 'rejected' | 'cancelled'
/** Tons de type de congé : légende du calendrier 10:383 (contourés). */
export type DotTypeTone = 'casual' | 'sick' | 'earned' | 'holiday'
export type DotTone = DotSolidTone | DotTypeTone
export type DotSize = 6 | 8 | 10

export interface DotProps {
  tone: DotTone
  /** Diamètre en px : 6 (pastille de statut), 8 (statistique, non lu), 10 (légende). */
  size?: DotSize
  /**
   * Fond clair du ton + contour 1 px de la couleur du ton (légende 10:385 : type/*-bg + type/*-fg).
   * `accent` n'a pas de teinte claire : il reste plein.
   */
  outlined?: boolean
  /** Nom accessible, seulement si le point porte du sens seul. Sinon il est décoratif. */
  label?: string
  className?: string
}

/** Point coloré : 25:822 (8, plein), 10:385 (10, fond clair + contour), 26:1296 (8, brand/600). */
export function Dot({ tone, size = 8, outlined = false, label, className }: DotProps) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }

  return (
    <span
      className={className ? `${styles.dot} ${className}` : styles.dot}
      data-tone={tone}
      data-size={size}
      data-outlined={outlined || undefined}
      {...a11y}
    />
  )
}
