import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { ApplyForLeave } from './ApplyForLeave.tsx'
import { applyForLeave, applyForLeaveInsufficientBalance } from '../../mocks/applyForLeave.ts'

const meta = {
  title: 'Écrans/ApplyForLeave',
  component: ApplyForLeave,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: applyForLeave,
    onSubmit: fn(),
    onCancel: fn(),
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran Employee / Apply for leave (5:44), 1440 × 900, données mockées (`src/mocks/applyForLeave.ts`). ' +
          'Jours ouvrés hors week-ends et jours fériés, demi-journée sur un seul jour, erreur de solde (9:424) ' +
          'avec envoi désactivé (Q5). `onSubmit` et `onCancel` ramènent sur My Leave dans l’app (S25).',
      },
    },
  },
} satisfies Meta<typeof ApplyForLeave>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 5:44 : Casual leave du 28 au 29 déc. 2026, 2 jours ouvrés, solde 8 → 6. */
export const Default: Story = {}

/** Erreur 9:424 : fin au 8 janv. 2027, 9 jours ouvrés pour 8 restants ; pas de pièce jointe ni de circuit. */
export const InsufficientBalance: Story = {
  args: { data: applyForLeaveInsufficientBalance },
}
