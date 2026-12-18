import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Payslips } from './Payslips.tsx'
import { payslips } from '../../mocks/payslips.ts'

const meta = {
  title: 'Écrans/Payslips',
  component: Payslips,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: payslips,
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran Employee / Payslips (25:989), 1440 × 900, données mockées (`src/mocks/payslips.ts`). ' +
          'Le filtre d’année s’applique côté client ; « Download all », « Download PDF » et les téléchargements ' +
          'de l’historique sont inertes tant qu’aucun gestionnaire n’est fourni (Q8, titre « Non maquetté »).',
      },
    },
  },
} satisfies Meta<typeof Payslips>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 25:989 : bulletin de novembre 2026, net de ₹62,400, 4 mois d'historique. */
export const Default: Story = {}
