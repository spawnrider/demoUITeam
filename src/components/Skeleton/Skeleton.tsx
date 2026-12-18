import type { CSSProperties } from 'react'
import styles from './Skeleton.module.css'

export type SkeletonRadius = 'xs' | 'full'

export interface SkeletonProps {
  /** Largeur : nombre en px ou longueur CSS (`'100%'` pour la barre étirée de 9:356). */
  width?: number | string
  /** Hauteur : nombre en px ou longueur CSS. */
  height?: number | string
  /** Rayon : `xs` (4, tous les squelettes de la maquette) ou `full` (pastilles, avatars). */
  radius?: SkeletonRadius
  className?: string
}

/** Bloc de chargement 9:357 : fond progress/track, rayon 4. Décoratif (`aria-hidden`). */
export function Skeleton({ width = '100%', height = 12, radius = 'xs', className }: SkeletonProps) {
  const style: CSSProperties = { width, height }

  return (
    <span
      className={className ? `${styles.skeleton} ${className}` : styles.skeleton}
      data-radius={radius}
      style={style}
      aria-hidden="true"
    />
  )
}
