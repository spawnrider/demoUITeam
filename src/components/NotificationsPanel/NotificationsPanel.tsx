import { useId, useState } from 'react'
import { Drawer } from '../Drawer/Drawer.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import { NotificationItem, type NotificationTone } from '../NotificationItem/NotificationItem.tsx'
import { TabPanel } from '../Tabs/TabPanel.tsx'
import { Tabs } from '../Tabs/Tabs.tsx'
import { TextLink } from '../TextLink/TextLink.tsx'
import styles from './NotificationsPanel.module.css'

export interface NotificationData {
  id: string
  icon: IconName
  tone: NotificationTone
  title: string
  body: string
  /** Date relative affichée (« 2 hours ago »). */
  time: string
  /** Date machine (ISO) de `<time>`. */
  dateTime?: string
  unread: boolean
}

export type NotificationsFilter = 'all' | 'unread'

export interface NotificationsPanelLabels {
  title: string
  all: string
  unread: string
  markAllRead: string
  /** Liste vide (filtre Unread sans notification non lue) : état non dessiné. */
  empty: string
}

const defaultLabels: NotificationsPanelLabels = {
  title: 'Notifications',
  all: 'All',
  unread: 'Unread',
  markAllRead: 'Mark all as read',
  empty: 'No unread notifications.',
}

export interface NotificationsPanelProps {
  open: boolean
  onClose: () => void
  notifications: NotificationData[]
  /** Filtre affiché. Sans valeur, le panneau gère lui-même l'onglet (départ sur `defaultFilter`). */
  filter?: NotificationsFilter
  defaultFilter?: NotificationsFilter
  onFilterChange?: (filter: NotificationsFilter) => void
  /** Clic sur une notification non lue : la marquer comme lue, sans navigation (Q9). */
  onSelect?: (id: string) => void
  /** « Mark all as read » (Q9). */
  onMarkAllRead: () => void
  labels?: Partial<NotificationsPanelLabels>
}

/**
 * Panneau de notifications (26:1271) : tiroir « Notifications », onglets All / Unread avec compteur
 * (26:1277), liste de `NotificationItem` et pied « Mark all as read » (26:1341). Les données et l'état
 * lu / non lu appartiennent à l'appelant.
 */
export function NotificationsPanel({
  open,
  onClose,
  notifications,
  filter,
  defaultFilter = 'all',
  onFilterChange,
  onSelect,
  onMarkAllRead,
  labels,
}: NotificationsPanelProps) {
  const text = { ...defaultLabels, ...labels }
  const idPrefix = useId()
  const [localFilter, setLocalFilter] = useState(defaultFilter)
  const current = filter ?? localFilter
  const unreadCount = notifications.filter((notification) => notification.unread).length

  const changeFilter = (id: string) => {
    const next: NotificationsFilter = id === 'unread' ? 'unread' : 'all'
    setLocalFilter(next)
    onFilterChange?.(next)
  }

  const renderList = (items: NotificationData[]) =>
    items.length > 0 ? (
      <ul className={styles.list}>
        {items.map(({ id, unread, ...notification }) => (
          <NotificationItem
            key={id}
            {...notification}
            unread={unread}
            onSelect={unread && onSelect ? () => onSelect(id) : undefined}
          />
        ))}
      </ul>
    ) : (
      <p className={styles.empty}>{text.empty}</p>
    )

  return (
    <Drawer
      open={open}
      title={text.title}
      onClose={onClose}
      footer={<TextLink onClick={onMarkAllRead}>{text.markAllRead}</TextLink>}
    >
      <Tabs
        variant="inset"
        label={text.title}
        idPrefix={idPrefix}
        value={current}
        onChange={changeFilter}
        items={[
          { id: 'all', label: text.all },
          // Compteur masqué à 0, comme le point de la cloche (Q9).
          { id: 'unread', label: text.unread, count: unreadCount > 0 ? unreadCount : undefined },
        ]}
      />
      <TabPanel idPrefix={idPrefix} id="all" value={current} className={styles.panel}>
        {renderList(notifications)}
      </TabPanel>
      <TabPanel idPrefix={idPrefix} id="unread" value={current} className={styles.panel}>
        {renderList(notifications.filter((notification) => notification.unread))}
      </TabPanel>
    </Drawer>
  )
}
