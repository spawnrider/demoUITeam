import type { MouseEventHandler } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import styles from './QuickAction.module.css'

export interface QuickActionProps {
  /** Icône de 18 px dans la pastille brand-50 (`plus`, `clock`, `download`, `user`). */
  icon: IconName
  /** Titre (« Apply for leave »), nom accessible de l'action avec la description. */
  title: string
  /** Description courte (« Plan time off »). */
  description: string
  /** Rend un lien `<a>` (navigation). */
  href?: string
  /** Sans `href`, rend un `<button>` (action sur la page). */
  onClick?: MouseEventHandler<HTMLElement>
  className?: string
}

/** Action rapide (24:813, 24:820, 24:828, 24:835), cliquable sur toute sa surface. */
export function QuickAction({ icon, title, description, href, onClick, className }: QuickActionProps) {
  const classes = className ? `${styles.action} ${className}` : styles.action
  const content = (
    <>
      <span className={styles.icon}>
        <Icon name={icon} size={18} />
      </span>
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        <span className={styles.description}>{description}</span>
      </span>
    </>
  )

  if (href !== undefined) {
    return (
      <a className={classes} href={href} onClick={onClick}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  )
}
