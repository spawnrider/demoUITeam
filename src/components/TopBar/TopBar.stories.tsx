import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { TopBar } from './TopBar.tsx'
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
          'La recherche appelle `onSearch` à la validation (cible à décider, Q6) ; la cloche appelle `onOpenNotifications` (écran 26:1112, hors périmètre).',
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
