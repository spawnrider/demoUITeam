import type { Meta, StoryObj } from '@storybook/react-vite'
import { BalanceItem } from './BalanceItem.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/BalanceItem',
  component: BalanceItem,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.cardContent}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { label: 'Casual leave', remaining: 8, total: 12, bar: 'used' },
  argTypes: { bar: { control: 'inline-radio', options: ['used', 'remaining'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Solde de congé (24:861). Q3 en attente : la barre montre les jours pris par défaut (`bar="used"`, comme la maquette) ou le restant (`bar="remaining"`).',
      },
    },
  },
} satisfies Meta<typeof BalanceItem>

export default meta

type Story = StoryObj<typeof meta>

export const BarUsed: Story = {}
export const BarRemaining: Story = { args: { bar: 'remaining' } }

/** Les 3 soldes de la carte Leave balance (24:857). */
export const AllBalances: Story = {
  render: () => (
    <div className={styles.stack}>
      <BalanceItem label="Casual leave" remaining={8} total={12} />
      <BalanceItem label="Sick leave" remaining={5} total={8} />
      <BalanceItem label="Earned leave" remaining={14} total={18} />
    </div>
  ),
}
