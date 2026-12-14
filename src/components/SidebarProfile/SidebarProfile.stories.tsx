import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { SidebarProfile } from './SidebarProfile.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/SidebarProfile',
  component: SidebarProfile,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.sidebarContent}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { name: 'Priya Nair', role: 'Product designer', initials: 'PN', onClick: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Carte de profil en bas de la sidebar (0:726). Avec `onClick`, rendue en `<button>` ; le menu suggéré par le chevron n\'est pas dessiné (Q7).',
      },
    },
  },
} satisfies Meta<typeof SidebarProfile>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Static: Story = {
  args: { onClick: undefined },
  parameters: { docs: { description: { story: 'Sans `onClick` : simple bloc non interactif.' } } },
}

export const Focus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('button')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600), proposé faute de maquette (Q5).' } } },
}
