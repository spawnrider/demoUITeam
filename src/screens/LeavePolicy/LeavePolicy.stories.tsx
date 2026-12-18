import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { LeavePolicy } from './LeavePolicy.tsx'
import { leavePolicy } from '../../mocks/leavePolicy.ts'

const meta = {
  title: 'Écrans/LeavePolicy',
  component: LeavePolicy,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: leavePolicy,
    onToggleLeaveType: fn(),
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran HR / Leave policy settings (10:915), 1440 × 900, données mockées (`src/mocks/leavePolicy.ts`). ' +
          'Les interrupteurs *Active* basculent chaque type ; « Add leave type » et « Add holiday » sont inertes ' +
          'tant qu’aucun gestionnaire n’est fourni (Q8, titre « Non maquetté »). Seul l’onglet *Leave types* est ' +
          'dessiné : *Holidays* affiche les jours fériés en pleine largeur, *Approval flow* les 3 étapes (Q8).',
      },
    },
  },
} satisfies Meta<typeof LeavePolicy>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 10:915 : onglet *Leave types*, 4 types actifs et 4 jours fériés. */
export const Default: Story = {}

/** Onglet *Holidays* (non dessiné, Q8) : la carte des jours fériés en pleine largeur. */
export const Holidays: Story = {
  args: { initialTab: 'holidays' },
}

/** Onglet *Approval flow* (non dessiné, Q8) : les 3 étapes du circuit. */
export const ApprovalFlow: Story = {
  args: { initialTab: 'approval-flow' },
}
