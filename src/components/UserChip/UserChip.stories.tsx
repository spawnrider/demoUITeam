import type { Meta, StoryObj } from '@storybook/react-vite'
import { UserChip } from './UserChip.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/UserChip',
  component: UserChip,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { name: 'Priya Nair', initials: 'PN' },
  parameters: {
    docs: {
      description: {
        component: 'Utilisateur connecté de la top bar (24:799) : avatar 32 et nom. Non interactif (Q7).',
      },
    },
  },
} satisfies Meta<typeof UserChip>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
