import type { Meta, StoryObj } from '@storybook/react-vite'
import { BalanceMeter } from './BalanceMeter.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/BalanceMeter',
  component: BalanceMeter,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.row}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { remaining: 8, total: 12, label: 'Casual leave balance' },
  parameters: {
    docs: {
      description: {
        component:
          'Jauge de solde du tableau *Leave balances* (10:651) : restant 14 · 600, « / quota » 12, mini-barre 64 × 4 du restant. Solde faible (≤ 25 % du quota, Q8) en status/rejected-fg (10:783). Les chiffres sont lus via la barre (`aria-valuetext`).',
      },
    },
  },
} satisfies Meta<typeof BalanceMeter>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: '8 / 12 (10:651).' } } },
}

export const Low: Story = {
  args: { remaining: 1 },
  parameters: { docs: { description: { story: '1 / 12, sous le seuil de 25 % (10:783).' } } },
}

export const LowThreshold: Story = {
  args: { remaining: 2, total: 8, label: 'Sick leave balance' },
  parameters: { docs: { description: { story: '2 / 8 = 25 % : encore faible (seuil inclus).' } } },
}
