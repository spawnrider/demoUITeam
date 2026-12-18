import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { TopBar } from './TopBar.tsx'
import { employeeNotifications } from '../../mocks/notifications.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/TopBar',
  component: TopBar,
  decorators: [
    (Story) => (
      <div className={styles.mainContent}>
        <Story />
      </div>
    ),
  ],
  args: {
    role: 'Employee',
    user: { name: 'Priya Nair', initials: 'PN' },
    hasUnread: true,
    onSearch: fn(),
    onOpenNotifications: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Barre supérieure (24:786) partagée par 16 écrans : recherche (24:787), rôle (24:793), cloche (24:795) et utilisateur (24:799). ' +
          'La recherche appelle `onSearch` à la validation (cible à décider, Q6) ; avec `notifications`, la cloche ouvre `NotificationsPanel` (26:1112) et le point suit l’état lu / non lu (Q9) ; sinon elle appelle seulement `onOpenNotifications`.',
      },
    },
  },
} satisfies Meta<typeof TopBar>

export default meta

type Story = StoryObj<typeof meta>

export const Unread: Story = {}
export const Read: Story = { args: { hasUnread: false } }

export const SearchFocus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('input')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600) sur le champ, proposé faute de maquette (Q5).' } } },
}

export const NotificationsFocus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('button')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600) sur la cloche (Q5).' } } },
}

/** Cloche reliée au panneau (26:1112) : clic pour l'ouvrir, « Mark all as read » efface le point. */
export const WithNotifications: Story = {
  args: { notifications: employeeNotifications },
}
