import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Attendance } from './Attendance.tsx'
import { attendance } from '../../mocks/attendance.ts'

const meta = {
  title: 'Écrans/Attendance',
  component: Attendance,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: attendance,
    onMonthChange: fn(),
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran Employee / Attendance (25:736), 1440 × 900, données mockées (`src/mocks/attendance.ts`), date figée ' +
          'au 14 décembre 2026 (Q13). Le Select de mois remonte le choix par `onMonthChange` ; « Regularise » reste ' +
          'inerte, titré « Non maquetté », sans gestionnaire (Q8).',
      },
    },
  },
} satisfies Meta<typeof Attendance>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 25:736 : décembre 2026, 9 jours pointés, semaine du 7 au 11 décembre. */
export const Default: Story = {}

/** Chargement (Q8) : squelettes des statistiques (9:356) et du tableau (9:377). Non dessiné pour cet écran. */
export const Loading: Story = {
  args: { loading: true },
}
