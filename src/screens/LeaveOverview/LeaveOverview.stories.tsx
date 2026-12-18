import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { LeaveOverview } from './LeaveOverview.tsx'
import { leaveOverview, requestApprovedToast } from '../../mocks/leaveOverview.ts'

const meta = {
  title: 'Écrans/LeaveOverview',
  component: LeaveOverview,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: leaveOverview,
    onApprove: fn(),
    onReject: fn(),
    onViewAll: fn(),
    onOpenLeavePolicy: fn(),
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran HR / Leave overview (6:76), 1440 × 900, données mockées (`src/mocks/leaveOverview.ts`), date ' +
          'figée au 14 décembre 2026 (Q13). « Approve » retire la demande de la liste, décrémente « Pending ' +
          'approvals » et affiche le toast « Request approved » (Q6, Q7). « Reject » remonte la demande par ' +
          '`onReject` : le refus exige un commentaire, saisi dans le panneau de revue (6:543). « Export » reste ' +
          'inerte, titré « Non maquetté » (Q8).',
      },
    },
  },
} satisfies Meta<typeof LeaveOverview>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 6:76 : 4 chiffres clés, 5 demandes en attente, 4 absents du jour. */
export const Default: Story = {}

/**
 * Frame 10:1103 : toast « Request approved » gardé à l'écran. Comme sur la maquette, le tableau est
 * montré complet ; dans l'app, la ligne approuvée disparaît (Q6, voir « Approve »).
 */
export const ApprovedToast: Story = {
  args: { defaultToasts: [requestApprovedToast], toastDuration: null },
}

/** Interaction (Q6) : « Approve » sur Priya Nair retire la ligne, passe le compteur à 6 et affiche le toast. */
export const Approve: Story = {
  args: { toastDuration: null },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Approve Priya Nair' }))
    await expect(args.onApprove).toHaveBeenCalled()
    await expect(canvas.getByText('Request approved')).toBeInTheDocument()
  },
}
