import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { MyRequestsCard } from './MyRequestsCard.tsx'
import { myRequests as requests, nextStep } from '../../mocks/dashboard.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/MyRequestsCard',
  component: MyRequestsCard,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.cardRow1}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { requests, nextStep, onViewAll: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Carte « My requests » (24:879), 362.67 × 266 : lien « View all » qui appelle `onViewAll`, une ligne `RequestItem` par demande ' +
          '(non cliquable, Q5) et la note « Next step » (24:897).',
      },
    },
  },
} satisfies Meta<typeof MyRequestsCard>

export default meta

type Story = StoryObj<typeof meta>

/** Les 2 demandes du dashboard et l'étape suivante (24:879). */
export const Default: Story = {}

/** Sans `nextStep` : pas de note de pied de carte. */
export const WithoutNextStep: Story = { args: { nextStep: undefined } }

/** Statuts pending, approved et rejected du Status badge (1:35), sans note. */
export const AllStatuses: Story = {
  args: {
    nextStep: undefined,
    requests: [
      { id: 'pending', leaveType: 'Casual leave', dateLabel: '18–19 Dec', durationLabel: '2 days', status: 'pending' },
      { id: 'approved', leaveType: 'Sick leave', dateLabel: '02 Dec', durationLabel: '1 day', status: 'approved' },
      { id: 'rejected', leaveType: 'Earned leave', dateLabel: '24 Nov', durationLabel: '1 day', status: 'rejected' },
    ],
  },
}

/** Annulée : statut cancelled. */
export const Cancelled: Story = {
  args: {
    nextStep: undefined,
    requests: [{ id: 'cancelled', leaveType: 'Casual leave', dateLabel: '10 Nov', durationLabel: '1 day', status: 'cancelled' }],
  },
}

/** Sans `onViewAll` : en-tête sans lien. */
export const WithoutViewAll: Story = { args: { onViewAll: undefined } }

/** Anneau de focus global (brand-600) sur « View all » (Q5). */
export const ViewAllFocus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('button')?.focus(),
}
