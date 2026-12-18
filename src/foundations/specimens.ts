// Spécimens des tokens complémentaires (UIT-19) : chaque entrée reproduit un nœud
// de la maquette avec ses tokens, pour la vérification visuelle contre le .fig.
// `width` (px) reprend la largeur du nœud texte quand il passe à la ligne.

export type TextSpecimen = {
  node: string
  font: string
  color: string
  background: string
  text: string
  width?: number
}

export type ShapeSpecimen = {
  node: string
  radius: string
  color: string
  width: number
  height: number
  /** Remplissage interne (barre de progression), largeur en px. */
  fill?: { color: string; width: number }
}

export const textSpecimens: TextSpecimen[] = [
  {
    node: '24:694',
    font: '--font-hero',
    color: '--color-text-inverse',
    background: '--color-brand-600',
    text: 'Leave, attendance and payroll in one calm place.',
    width: 520,
  },
  {
    node: '24:695',
    font: '--font-lead',
    color: '--color-brand-50',
    background: '--color-brand-600',
    text: 'Apply for time off, track your hours and download payslips. Managers approve in seconds.',
    width: 520,
  },
  {
    node: '24:692',
    font: '--font-logo-lg',
    color: '--color-text-inverse',
    background: '--color-brand-600',
    text: 'Cadence',
  },
  {
    node: '9:514',
    font: '--font-label-strong',
    color: '--color-danger',
    background: '--color-status-rejected-bg',
    text: 'Not enough Casual leave',
  },
  {
    node: '26:1294',
    font: '--font-body-sm',
    color: '--color-text-secondary',
    background: '--color-brand-50',
    text: 'Casual leave, 18–19 Dec, was sent to Rahul Mehta for approval.',
    width: 323,
  },
  {
    node: '17:567',
    font: '--font-micro-medium',
    color: '--color-text-secondary',
    background: '--color-bg-surface',
    text: 'Home',
  },
  {
    node: '17:572',
    font: '--font-micro-semibold',
    color: '--color-brand-600',
    background: '--color-bg-surface',
    text: 'Leave',
  },
]

export const shapeSpecimens: ShapeSpecimen[] = [
  {
    node: '10:655',
    radius: '--radius-2xs',
    color: '--color-progress-track',
    width: 64,
    height: 4,
    fill: { color: '--color-accent-500', width: 43 },
  },
  { node: '25:973', radius: '--radius-sm-minus', color: '--color-accent-500', width: 36, height: 96 },
  { node: '25:982', radius: '--radius-sm-minus', color: '--color-chart-late', width: 36, height: 94 },
]
