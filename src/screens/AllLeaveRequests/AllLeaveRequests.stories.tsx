import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent, within } from 'storybook/test'
import { AllLeaveRequests } from './AllLeaveRequests.tsx'
import { allLeaveRequests } from '../../mocks/allLeaveRequests.ts'

const meta = {
  title: 'Écrans/AllLeaveRequests',
  component: AllLeaveRequests,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: allLeaveRequests,
    onApprove: fn(),
    onReject: fn(),
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran HR / All leave requests (6:338), 1440 × 900, données mockées (`src/mocks/allLeaveRequests.ts`). ' +
          'Filtres appliqués côté client (Q8) ; un clic sur une ligne l’ouvre dans le panneau de revue. ' +
          '*Approve* passe la demande en *Approved* avec un toast ; *Reject* exige un commentaire (Q6).',
      },
    },
  },
} satisfies Meta<typeof AllLeaveRequests>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 6:338 : 6 demandes, celle de Priya Nair ouverte dans le panneau. */
export const Default: Story = {}

/** Panneau fermé (×) : le tableau prend toute la largeur. */
export const NoSelection: Story = {
  args: { defaultSelectedId: null },
}

/** Filtres sans résultat : EmptyState dans la carte du tableau (état non dessiné). */
export const NoMatch: Story = {
  args: { defaultSelectedId: null, defaultFilters: { status: 'pending', leaveType: 'sick', department: 'design' } },
}

/** *Reject* sans commentaire : le champ passe en erreur (Q6). */
export const RejectWithoutComment: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Reject' }))
  },
}

/** *Approve* : la ligne passe en *Approved*, le panneau en lecture seule et le toast s'affiche (Q6, Q7). */
export const Approved: Story = {
  args: { toastDuration: null },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Approve' }))
  },
}
