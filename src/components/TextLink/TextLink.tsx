import type { MouseEventHandler, ReactNode } from 'react'
import styles from './TextLink.module.css'

export type TextLinkWeight = 'medium' | 'semibold'

export interface TextLinkProps {
  children: ReactNode
  /** medium : dashboard (24:860) · semibold : « View all » des écrans RH (6:179). */
  weight?: TextLinkWeight
  /** Rend un lien `<a>` (navigation). */
  href?: string
  /** Sans `href`, rend un `<button>` (action sur la page). */
  onClick?: MouseEventHandler<HTMLElement>
  className?: string
}

/** Lien texte des en-têtes de carte (« View all » 24:860, « Team calendar » 24:902). */
export function TextLink({ children, weight = 'medium', href, onClick, className }: TextLinkProps) {
  const classes = [styles.link, weight === 'semibold' && styles.semibold, className].filter(Boolean).join(' ')

  if (href !== undefined) {
    return (
      <a className={classes} href={href} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  )
}
