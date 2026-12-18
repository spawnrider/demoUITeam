import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent, within } from 'storybook/test'
import { ReviewPanel } from './ReviewPanel.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/ReviewPanel',
  component: ReviewPanel,
  decorators: [
    // Interlignes auto de l'écran 6:338 (AppShell `leading="auto"`).
    (Story) => (
      <div className={styles.canvas} data-leading="auto">
        <Story />
      </div>
    ),
  ],
  args: {
    request: {
      employee: { name: 'Priya Nair', initials: 'PN', details: 'Design · Reports to Rahul Mehta' },
      leaveType: 'Casual leave',
      dates: '28–29 Dec 2026',
      duration: '2 days',
      appliedOn: '10 Dec 2026',
      balance: '8 days → 6 days',
      reason: 'Family function out of town.',
      overlapNote: '1 teammate (Kavya Menon) is also on leave on 29 Dec.',
    },
    onApprove: fn(),
    onReject: fn(),
    onClose: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Panneau de revue d’une demande (6:543, 400 px) : employé, 5 lignes clé-valeur, motif, alerte de ' +
          'chevauchement, commentaire et actions. *Reject* exige un commentaire (Q6). Sans `onApprove` ni ' +
          '`onReject`, le panneau est en lecture seule.',
      },
    },
  },
} satisfies Meta<typeof ReviewPanel>

export default meta

type Story = StoryObj<typeof meta>

/** 6:543 : demande de Priya Nair, chevauchement avec Kavya Menon. */
export const Default: Story = {}

/** Sans chevauchement : pas d'alerte. */
export const NoOverlap: Story = {
  args: { request: { ...meta.args.request, overlapNote: undefined } },
}

/** *Reject* sans commentaire : le champ passe en erreur (état non dessiné, style de DateInput en erreur, Q6). */
export const RejectWithoutComment: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Reject' }))
  },
}

/** Demande déjà traitée : ni commentaire ni actions (état non dessiné). */
export const ReadOnly: Story = {
  args: { onApprove: undefined, onReject: undefined },
}
