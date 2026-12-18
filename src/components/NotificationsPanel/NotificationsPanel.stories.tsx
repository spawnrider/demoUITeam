import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { employeeNotifications } from '../../mocks/notifications.ts'
import { NotificationButton } from '../NotificationButton/NotificationButton.tsx'
import { NotificationsPanel, type NotificationsPanelProps } from './NotificationsPanel.tsx'
import styles from '../stories.module.css'

// Panneau ouvert depuis la cloche, avec l'état lu / non lu tenu par la story (Q9).
function PanelWithBell(props: NotificationsPanelProps) {
  const [open, setOpen] = useState(props.open)
  const [notifications, setNotifications] = useState(props.notifications)
  const markRead = (id?: string) =>
    setNotifications((items) => items.map((item) => (id === undefined || item.id === id ? { ...item, unread: false } : item)))

  return (
    <div className={styles.canvas}>
      <NotificationButton hasUnread={notifications.some((item) => item.unread)} onClick={() => setOpen(true)} />
      <NotificationsPanel
        {...props}
        open={open}
        notifications={notifications}
        onClose={() => {
          setOpen(false)
          props.onClose()
        }}
        onSelect={(id) => {
          markRead(id)
          props.onSelect?.(id)
        }}
        onMarkAllRead={() => {
          markRead()
          props.onMarkAllRead()
        }}
      />
    </div>
  )
}

const meta = {
  title: 'Organismes/NotificationsPanel',
  component: NotificationsPanel,
  render: (args) => <PanelWithBell {...args} />,
  globals: { viewport: { value: 'desktop' } },
  args: {
    open: true,
    notifications: employeeNotifications,
    onClose: fn(),
    onSelect: fn(),
    onMarkAllRead: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Panneau de notifications (26:1271) dans un `Drawer` : onglets All / Unread avec compteur (26:1277), 6 `NotificationItem` et pied « Mark all as read » (26:1341). Q9 : *Unread* filtre la liste, un clic sur une notification non lue la marque comme lue, *Mark all as read* retire fonds et points ; le point de la cloche disparaît quand tout est lu.',
      },
      story: { inline: false, height: '900px' },
    },
  },
} satisfies Meta<typeof NotificationsPanel>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = {
  parameters: { docs: { description: { story: 'Onglet All, 2 notifications non lues (26:1271).' } } },
}

export const Unread: Story = {
  args: { defaultFilter: 'unread' },
  parameters: { docs: { description: { story: 'Onglet Unread : seules les non lues.' } } },
}

export const AllRead: Story = {
  args: { notifications: employeeNotifications.map((item) => ({ ...item, unread: false })) },
  parameters: {
    docs: { description: { story: 'Après « Mark all as read » : plus de fond ni de point, compteur masqué.' } },
  },
}

export const UnreadEmpty: Story = {
  args: { defaultFilter: 'unread', notifications: employeeNotifications.map((item) => ({ ...item, unread: false })) },
  parameters: { docs: { description: { story: 'Onglet Unread sans notification non lue (état non dessiné).' } } },
}

export const Closed: Story = {
  args: { open: false },
  parameters: { docs: { description: { story: 'Fermé : cloche avec point non lu ; un clic ouvre le panneau.' } } },
}
