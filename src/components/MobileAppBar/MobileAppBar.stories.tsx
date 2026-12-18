import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { MobileAppBar } from './MobileAppBar.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/MobileAppBar',
  component: MobileAppBar,
  decorators: [
    // Interligne automatique d'Inter de l'écran mobile, posé par MobileShell (tokens.css).
    (Story) => (
      <div className={styles.mobileWidth} data-leading="auto">
        <Story />
      </div>
    ),
  ],
  args: {
    title: 'My leave',
    user: { name: 'Priya Nair', initials: 'PN' },
    hasUnread: true,
    onOpenNotifications: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Barre du haut des écrans mobiles : titre, cloche et avatar (17:485) ou bouton retour et titre (17:584). Le titre est le `<h1>` de l’écran.',
      },
    },
  },
} satisfies Meta<typeof MobileAppBar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Read: Story = { args: { hasUnread: false } }

export const Back: Story = {
  args: { title: 'Apply for leave', user: undefined, onBack: fn() },
}

export const BackFocus: Story = {
  args: { title: 'Apply for leave', user: undefined, onBack: fn() },
  play: ({ canvasElement }) => canvasElement.querySelector('button')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600) sur le retour, proposé faute de maquette (Q5).' } } },
}
