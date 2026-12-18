import type { Meta, StoryObj } from '@storybook/react-vite'
import { RequestSummaryCard } from './RequestSummaryCard.tsx'
import { approvalSteps } from '../../mocks/applyForLeave.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/RequestSummaryCard',
  component: RequestSummaryCard,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <Story />
      </div>
    ),
  ],
  args: {
    leaveType: 'Casual leave',
    duration: '2 days',
    balanceNow: '8 days',
    balanceAfter: '6 days',
    steps: approvalSteps,
    overlapNote: 'No teammates are on leave on these dates.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Résumé de la demande (5:152, 360 px) : lignes clé-valeur, solde après, circuit d’approbation et note de ' +
          'chevauchement. Erreur (9:526) : solde après en danger, sans circuit ni note (Q5).',
      },
    },
  },
} satisfies Meta<typeof RequestSummaryCard>

export default meta

type Story = StoryObj<typeof meta>

/** 5:152 : solde 8 → 6, circuit en 3 étapes, aucun chevauchement. */
export const Default: Story = {}

/** 9:526 : solde après négatif, sans circuit ni note. */
export const InsufficientBalance: Story = {
  args: { duration: '9 days', balanceAfter: '−1 day', insufficient: true, steps: undefined, overlapNote: undefined },
}
