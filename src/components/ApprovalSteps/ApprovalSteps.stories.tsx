import type { Meta, StoryObj } from '@storybook/react-vite'
import { ApprovalSteps } from './ApprovalSteps.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/ApprovalSteps',
  component: ApprovalSteps,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.summaryContent}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    label: 'Approval flow',
    steps: [
      { label: 'Submitted by you', done: true },
      { label: 'Team lead review', done: false },
      { label: 'HR confirmation', done: false },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Circuit d\'approbation du résumé de demande (5:169 → 5:177) : liste ordonnée ; étape faite = pastille brand/600 + coche, à venir = contour border/strong. L\'état de chaque étape est lu (« Done » / « Pending »).',
      },
    },
  },
} satisfies Meta<typeof ApprovalSteps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: 'Les 3 étapes, la première faite (5:169, 5:174, 5:177).' } } },
}

export const DoneStep: Story = {
  args: { steps: [{ label: 'Submitted by you', done: true }] },
  parameters: { docs: { description: { story: 'Étape faite seule (5:169).' } } },
}

export const PendingStep: Story = {
  args: { steps: [{ label: 'Team lead review', done: false }] },
  parameters: { docs: { description: { story: 'Étape à venir seule (5:174).' } } },
}

export const AllDone: Story = {
  args: {
    steps: [
      { label: 'Submitted by you', done: true },
      { label: 'Team lead review', done: true },
      { label: 'HR confirmation', done: true },
    ],
  },
  parameters: { docs: { description: { story: 'Circuit terminé (non dessiné, même traitement par étape).' } } },
}
