import type { Meta, StoryObj } from '@storybook/react-vite'
import { WeeklyHoursChart } from './WeeklyHoursChart.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/WeeklyHoursChart',
  component: WeeklyHoursChart,
  decorators: [
    (Story) => (
      <div className={styles.weeklyChartWidth}>
        <Story />
      </div>
    ),
  ],
  args: {
    caption: 'Hours this week',
    max: 700,
    days: [
      { label: 'Mon', minutes: 523 },
      { label: 'Tue', minutes: 547 },
      { label: 'Wed', minutes: 538 },
      { label: 'Thu', minutes: 511, late: true },
      { label: 'Fri', minutes: 546 },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Barres des heures de la semaine (25:971) : hauteur proportionnelle à `minutes / max`, retard en ' +
          '`status/pending-fg`. Les valeurs sont lues dans un tableau masqué visuellement.',
      },
    },
  },
} satisfies Meta<typeof WeeklyHoursChart>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 25:971 : semaine du 7 au 11 décembre, jeudi en retard. */
export const Default: Story = {}

/** Semaine incomplète : barre vide le jour sans pointage. */
export const PartialWeek: Story = {
  args: {
    days: [
      { label: 'Mon', minutes: 523 },
      { label: 'Tue', minutes: 185 },
      { label: 'Wed', minutes: 0 },
      { label: 'Thu', minutes: 0 },
      { label: 'Fri', minutes: 0 },
    ],
  },
}
