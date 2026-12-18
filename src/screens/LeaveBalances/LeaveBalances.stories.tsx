import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { LeaveBalances } from './LeaveBalances.tsx'
import { leaveBalances } from '../../mocks/leaveBalances.ts'

const meta = {
  title: 'Écrans/Leave balances',
  component: LeaveBalances,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: leaveBalances,
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran HR / Leave balances (10:545), 1440 × 900, données mockées (`src/mocks/leaveBalances.ts`, 62 employés). ' +
          'Recherche par nom, filtres de département et d’année et pagination appliqués côté client (Q8) ; ' +
          'solde faible en rouge à 25 % du quota ou moins. « Export » est inerte tant qu’aucun gestionnaire ' +
          'n’est fourni (titre « Non maquetté »). Aucun point d’entrée dans la maquette (Q2).',
      },
    },
  },
} satisfies Meta<typeof LeaveBalances>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 10:545 : page 1 sur 8, soldes 2026, trois soldes faibles. */
export const Default: Story = {}
