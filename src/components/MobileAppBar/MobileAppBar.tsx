import type { MouseEventHandler } from 'react'
import { Avatar } from '../Avatar/Avatar.tsx'
import { Icon } from '../Icon/Icon.tsx'
import { NotificationButton } from '../NotificationButton/NotificationButton.tsx'
import styles from './MobileAppBar.module.css'

export interface MobileAppBarUser {
  name: string
  initials: string
}

export interface MobileAppBarProps {
  /** Titre de l'écran (« My leave » 17:487), rendu en `<h1>`. */
  title: string
  /** Affiche le bouton retour (chevron-left 17:586) à gauche du titre. */
  onBack?: MouseEventHandler<HTMLButtonElement>
  /** Nom accessible du bouton retour. */
  backLabel?: string
  /** Utilisateur connecté : affiche la cloche et l'avatar à droite (Right 17:488). */
  user?: MobileAppBarUser
  /** Point de notification non lue sur la cloche (17:489). */
  hasUnread?: boolean
  onOpenNotifications?: MouseEventHandler<HTMLButtonElement>
  className?: string
}

/** Barre du haut des écrans mobiles : titre, cloche et avatar (17:485) ou retour et titre (17:584). */
export function MobileAppBar({
  title,
  onBack,
  backLabel = 'Back',
  user,
  hasUnread = false,
  onOpenNotifications,
  className,
}: MobileAppBarProps) {
  return (
    <header className={className ? `${styles.bar} ${className}` : styles.bar}>
      <div className={styles.left}>
        {onBack && (
          <button type="button" className={styles.back} aria-label={backLabel} onClick={onBack}>
            <Icon name="chevron-left" size={22} />
          </button>
        )}
        <h1 className={styles.title}>{title}</h1>
      </div>
      {user && (
        <div className={styles.right}>
          <NotificationButton hasUnread={hasUnread} onClick={onOpenNotifications} />
          <Avatar className={styles.avatar} initials={user.initials} name={user.name} size={32} />
        </div>
      )}
    </header>
  )
}
