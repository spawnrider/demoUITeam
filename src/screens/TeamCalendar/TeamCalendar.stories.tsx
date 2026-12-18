import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { TeamCalendar } from './TeamCalendar.tsx'
import { teamCalendar } from '../../mocks/teamCalendar.ts'

const meta = {
  title: 'Écrans/TeamCalendar',
  component: TeamCalendar,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: teamCalendar,
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran HR / Team calendar (10:320), 1440 × 900, données mockées (`src/mocks/teamCalendar.ts`). ' +
          '‹ › changent de mois, « Today » revient à décembre 2026 ; les filtres de département et de type ' +
          's’appliquent côté client, les jours fériés restent affichés (Q8).',
      },
    },
  },
} satisfies Meta<typeof TeamCalendar>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 10:320 : décembre 2026, aujourd'hui lundi 14. */
export const Default: Story = {}
