import type { CSSProperties, KeyboardEvent, ReactNode } from 'react'
import { Skeleton } from '../Skeleton/Skeleton.tsx'
import styles from './DataTable.module.css'

export type DataTableAlign = 'start' | 'center' | 'end'
export type DataTableEmphasis = 'primary' | 'secondary'
export type DataTableDensity = 'compact' | 'comfortable'

export interface DataTableColumn<Row> {
  key: string
  header: ReactNode
  /**
   * Largeur du contenu de la colonne en px (largeur de la cellule Figma, padding non compris).
   * Sans largeur, la colonne prend la place restante (en général la dernière).
   */
  width?: number
  align?: DataTableAlign
  /**
   * Texte par défaut des cellules : `secondary` (14 · 400 text-secondary, dates, nombres) ou
   * `primary` (14 · 500 text-primary, première colonne « Casual leave » 4:113).
   */
  emphasis?: DataTableEmphasis
  /** Contenu de la cellule ; par défaut la valeur `row[key]`. */
  render?: (row: Row) => ReactNode
  /** Bloc de chargement de la colonne (9:382 à 9:386) ; 110 × 12 par défaut. */
  skeleton?: { width: number; height?: number }
}

export interface DataTableProps<Row> {
  columns: DataTableColumn<Row>[]
  rows: Row[]
  getRowId: (row: Row) => string
  /** Nom accessible du tableau (légende masquée visuellement). */
  caption: string
  /** Ligne sélectionnée (6:447) : fond brand/50, `aria-current`. */
  selectedId?: string
  /** Rend les lignes cliquables et activables au clavier (Entrée, Espace). */
  onRowClick?: (row: Row) => void
  /**
   * compact : padding vertical 12 (6:423, 25:845, 10:997…) ·
   * comfortable : padding vertical 14 (« My applications » 4:94).
   */
  density?: DataTableDensity
  /** Chargement (9:377) : lignes de squelettes à la place de l'en-tête et des lignes. */
  loading?: boolean
  /** Nombre de lignes de squelettes (5 dans 9:377). */
  loadingRows?: number
  /** Texte annoncé pendant le chargement. */
  loadingLabel?: string
  /** Contenu affiché quand `rows` est vide (en général un `EmptyState`, 9:263). */
  empty?: ReactNode
  /** Pied du tableau (en général une `Pagination`, 10:908). */
  footer?: ReactNode
  className?: string
}

const alignClass: Record<DataTableAlign, string | undefined> = {
  start: undefined,
  center: styles.alignCenter,
  end: styles.alignEnd,
}

function cellValue<Row>(row: Row, key: string): ReactNode {
  const value = (row as Record<string, unknown>)[key]
  return typeof value === 'string' || typeof value === 'number' ? value : null
}

/**
 * Tableau de données générique des écrans (4:94, 25:845, 25:1125, 6:176, 6:423, 10:630,
 * 10:997, 26:939) : en-tête sur fond bg/app, lignes à bordure haute. À placer dans une
 * `Card variant="flush"`, sous son `CardHeader`.
 */
export function DataTable<Row>({
  columns,
  rows,
  getRowId,
  caption,
  selectedId,
  onRowClick,
  density = 'compact',
  loading = false,
  loadingRows = 5,
  loadingLabel = `Loading ${caption}`,
  empty,
  footer,
  className,
}: DataTableProps<Row>) {
  const classes = [styles.root, className].filter(Boolean).join(' ')

  if (loading) {
    return (
      <div className={classes} aria-busy="true">
        <p className={styles.visuallyHidden} role="status">
          {loadingLabel}
        </p>
        {Array.from({ length: loadingRows }, (_, index) => (
          <div key={index} className={styles.skeletonRow} aria-hidden="true">
            {columns.map((column) => (
              <Skeleton
                key={column.key}
                width={column.skeleton?.width ?? 110}
                height={column.skeleton?.height ?? 12}
              />
            ))}
          </div>
        ))}
      </div>
    )
  }

  if (rows.length === 0 && empty) {
    return (
      <div className={classes}>
        <div className={styles.empty}>{empty}</div>
        {footer}
      </div>
    )
  }

  const activate = (event: KeyboardEvent<HTMLTableRowElement>, row: Row) => {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onRowClick?.(row)
    }
  }

  return (
    <div className={classes}>
      <table className={styles.table} data-density={density}>
        <caption className={styles.visuallyHidden}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => {
              const style: CSSProperties | undefined = column.width ? { width: column.width } : undefined
              return (
                <th key={column.key} scope="col" className={alignClass[column.align ?? 'start']} style={style}>
                  {column.header}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const id = getRowId(row)
            const selected = id === selectedId
            return (
              <tr
                key={id}
                className={onRowClick ? styles.clickable : undefined}
                data-selected={selected || undefined}
                aria-current={selected || undefined}
                tabIndex={onRowClick ? 0 : undefined}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                onKeyDown={onRowClick ? (event) => activate(event, row) : undefined}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={alignClass[column.align ?? 'start']}
                    data-emphasis={column.emphasis ?? 'secondary'}
                  >
                    <div className={styles.cell}>
                      {column.render ? column.render(row) : cellValue(row, column.key)}
                    </div>
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
      {footer}
    </div>
  )
}
