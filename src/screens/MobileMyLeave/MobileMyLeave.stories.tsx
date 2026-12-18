import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { MobileMyLeave } from './MobileMyLeave.tsx'
import { myLeave } from '../../mocks/myLeave.ts'

const meta = {
  title: 'Écrans/MobileMyLeave',
  component: MobileMyLeave,
  globals: { viewport: { value: 'mobile' } },
  args: {
    data: myLeave,
    onApplyForLeave: fn(),
    onViewAll: fn(),
    onOpenNotifications: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran Mobile / Employee — My Leave (17:484), 390 × 844, mêmes données que My Leave desktop ' +
          '(`src/mocks/myLeave.ts`) : soldes compacts, les 4 dernières demandes, onglet Leave actif. ' +
          'Home mène au dashboard et Profile à la page non maquettée (Q1). « View all » n’est affiché que si son ' +
          'gestionnaire est fourni.',
      },
    },
  },
} satisfies Meta<typeof MobileMyLeave>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 17:484 : 4 soldes, « Apply for leave », 4 demandes et la barre d'onglets. */
export const Default: Story = {}
