import styles from './AnnouncementItem.module.css'

export interface AnnouncementItemProps {
  /** Titre de l'annonce (« Office closed on Friday, 25 Dec »). */
  title: string
  /** Date de publication (« 10 Dec »), précédée de « Posted ». */
  postedOn: string
  /** Auteur ou service (« HR »). */
  author: string
  className?: string
}

/** Ligne d'annonce (24:924, 24:927, 24:930), élément `<li>` à placer dans un `<ul>`. */
export function AnnouncementItem({ title, postedOn, author, className }: AnnouncementItemProps) {
  return (
    <li className={className ? `${styles.item} ${className}` : styles.item}>
      <span className={styles.title}>{title}</span>
      <span className={styles.meta}>
        Posted {postedOn} · {author}
      </span>
    </li>
  )
}
