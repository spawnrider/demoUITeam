import { useState, type FormEvent } from 'react'
import { Chip } from '../Chip/Chip.tsx'
import { NotificationButton } from '../NotificationButton/NotificationButton.tsx'
import { SearchField } from '../SearchField/SearchField.tsx'
import { UserChip } from '../UserChip/UserChip.tsx'
import styles from './TopBar.module.css'

export interface TopBarUser {
  name: string
  initials: string
}

export interface TopBarProps {
  /** Libellé de la pastille de rôle (24:793), ex. « Employee ». */
  role: string
  /** Utilisateur connecté (24:799). */
  user: TopBarUser
  /** Point de notification non lue sur la cloche (24:798). */
  hasUnread?: boolean
  /** Appelé à la validation du champ de recherche (Entrée). La cible reste à décider (Q6). */
  onSearch?: (query: string) => void
  /** Ouverture des notifications (écran 26:1112, hors périmètre). */
  onOpenNotifications?: () => void
  searchPlaceholder?: string
  className?: string
}

/** Barre supérieure partagée par les écrans desktop (24:786) : recherche à gauche, rôle, cloche et utilisateur à droite. */
export function TopBar({
  role,
  user,
  hasUnread = false,
  onSearch,
  onOpenNotifications,
  searchPlaceholder,
  className,
}: TopBarProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch?.(query)
  }

  return (
    <header className={className ? `${styles.bar} ${className}` : styles.bar}>
      <form role="search" className={styles.search} onSubmit={handleSubmit}>
        <SearchField
          placeholder={searchPlaceholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </form>
      <div className={styles.right}>
        <Chip tone="brand">{role}</Chip>
        <NotificationButton hasUnread={hasUnread} onClick={onOpenNotifications} />
        <UserChip name={user.name} initials={user.initials} />
      </div>
    </header>
  )
}
