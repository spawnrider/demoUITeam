import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { LeaveBalanceCard } from './LeaveBalanceCard.tsx'
import { leaveBalances as balances } from '../../mocks/dashboard.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/LeaveBalanceCard',
  component: LeaveBalanceCard,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.cardRow1}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { balances, onViewAll: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Carte « Leave balance » (24:857), 362.67 × 266 : lien « View all » qui appelle `onViewAll`, un `BalanceItem` par type de congé. ' +
          'Q3 tranchée : la barre représente les jours restants (8 of 12 → 8/12), écart assumé avec la maquette qui remplit les jours pris.',
      },
    },
  },
} satisfies Meta<typeof LeaveBalanceCard>

export default meta

type Story = StoryObj<typeof meta>

/** Les 3 soldes du dashboard (24:857). */
export const Default: Story = {}

/** Un seul type de congé. */
export const SingleBalance: Story = { args: { balances: balances.slice(0, 1) } }

/** Solde épuisé et solde complet : barre vide et barre pleine. */
export const EmptyAndFullBalances: Story = {
  args: {
    balances: [
      { id: 'casual', label: 'Casual leave', remaining: 0, total: 12 },
      { id: 'sick', label: 'Sick leave', remaining: 8, total: 8 },
    ],
  },
}

/** Sans `onViewAll` : en-tête sans lien. */
export const WithoutViewAll: Story = { args: { onViewAll: undefined } }

/** Anneau de focus global (brand-600) sur « View all » (Q5). */
export const ViewAllFocus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('button')?.focus(),
}
