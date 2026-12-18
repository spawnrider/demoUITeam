import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { MobileApplyForLeave } from './MobileApplyForLeave.tsx'
import { applyForLeave } from '../../mocks/applyForLeave.ts'

const meta = {
  title: 'Écrans/MobileApplyForLeave',
  component: MobileApplyForLeave,
  globals: { viewport: { value: 'mobile' } },
  args: {
    data: applyForLeave,
    onSubmit: fn(),
    onBack: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran Mobile / Employee — Apply for leave (17:583), 390 × 844, mêmes données que Apply for leave desktop ' +
          '(`src/mocks/applyForLeave.ts`). `LeaveRequestForm` en `layout="mobile"` : sans résumé ni « Cancel », ' +
          '« Submit request » dans l’ActionBar. Mêmes règles de calcul que sur desktop (Q5).',
      },
    },
  },
} satisfies Meta<typeof MobileApplyForLeave>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 17:583 : Casual leave du 28 au 29 déc. 2026, 2 jours ouvrés, 6 jours restants après la demande. */
export const Default: Story = {}
