import { useState, type FormEvent } from 'react'
import { Chip } from '../Chip/Chip.tsx'
import { NotificationButton } from '../NotificationButton/NotificationButton.tsx'
import { NotificationsPanel, type NotificationData } from '../NotificationsPanel/NotificationsPanel.tsx'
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
  /** Point de notification non lue sur la cloche (24:798). Ignoré si `notifications` est fourni. */
  hasUnread?: boolean
  /**
   * Notifications de l'utilisateur : la cloche ouvre alors `NotificationsPanel` (26:1112). L'état lu /
   * non lu part de ces données puis vit dans la barre ; le point de la cloche en découle (Q9).
   */
  notifications?: NotificationData[]
  /** Appelé à la validation du champ de recherche (Entrée). La cible reste à décider (Q6). */
  onSearch?: (query: string) => void
  /** Clic sur la cloche (en plus de l'ouverture du panneau si `notifications` est fourni). */
  onOpenNotifications?: () => void
  /** Ouvre le panneau des notifications au premier rendu (frame 26:1112 de l'app de démo). */
  defaultNotificationsOpen?: boolean
  searchPlaceholder?: string
  className?: string
}

/** Barre supérieure partagée par les écrans desktop (24:786) : recherche à gauche, rôle, cloche et utilisateur à droite. */
export function TopBar({
  role,
  user,
  hasUnread = false,
  notifications,
  onSearch,
  onOpenNotifications,
  defaultNotificationsOpen = false,
  searchPlaceholder,
  className,
}: TopBarProps) {
  const [query, setQuery] = useState('')
  const [items, setItems] = useState(notifications)
  const [panelOpen, setPanelOpen] = useState(defaultNotificationsOpen)
  const unread = items ? items.some((item) => item.unread) : hasUnread

  const openNotifications = () => {
    if (items) setPanelOpen(true)
    onOpenNotifications?.()
  }
  // Sans `id` : « Mark all as read ». Avec `id` : clic sur une notification, sans navigation (Q9).
  const markRead = (id?: string) =>
    setItems((current) =>
      current?.map((item) => (id === undefined || item.id === id ? { ...item, unread: false } : item)),
    )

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
        <NotificationButton hasUnread={unread} onClick={openNotifications} />
        <UserChip name={user.name} initials={user.initials} />
      </div>
      {items && (
        <NotificationsPanel
          open={panelOpen}
          onClose={() => setPanelOpen(false)}
          notifications={items}
          onSelect={markRead}
          onMarkAllRead={() => markRead()}
        />
      )}
    </header>
  )
}
