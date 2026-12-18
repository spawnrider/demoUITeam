import type { Meta, StoryObj } from '@storybook/react-vite'
import { MonthCalendar } from './MonthCalendar.tsx'
import styles from './MonthCalendar.stories.module.css'

const meta = {
  title: 'Organismes/MonthCalendar',
  component: MonthCalendar,
  decorators: [
    (Story) => (
      // Interlignes automatiques de l'écran Team calendar (AppShell `leading="auto"`).
      <div className={styles.frame} data-leading="auto">
        <Story />
      </div>
    ),
  ],
  args: {
    month: '2026-12',
    today: '2026-12-14',
    label: 'Team calendar, December 2026',
    events: [
      { id: '1', date: '2026-12-04', label: 'Kavya M.', type: 'sick', description: 'Sick leave' },
      { id: '2', date: '2026-12-07', label: 'Neha J.', type: 'casual', description: 'Casual leave' },
      { id: '3', date: '2026-12-08', label: 'Neha J.', type: 'casual', description: 'Casual leave' },
      { id: '4', date: '2026-12-14', label: 'Vikram S.', type: 'sick', description: 'Sick leave' },
      { id: '5', date: '2026-12-14', label: 'Kavya M.', type: 'casual', description: 'Casual leave' },
      { id: '6', date: '2026-12-14', label: 'Arjun P.', type: 'earned', description: 'Earned leave' },
      { id: '7', date: '2026-12-15', label: 'Vikram S.', type: 'sick', description: 'Sick leave' },
      { id: '8', date: '2026-12-17', label: 'Rohan K.', type: 'casual', pending: true, description: 'Casual leave' },
      { id: '9', date: '2026-12-25', label: 'Christmas Day', type: 'holiday', description: 'Holiday' },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Grille mensuelle (O10, 10:422) : 7 colonnes du lundi au dimanche, cellules de 104 px, week-ends et jours hors du mois sur `bg/app`, ' +
          'aujourd’hui en pastille `brand/600`, au plus `maxPerDay` puces (`LeaveChip`) puis « +N more » sans popover (Q8). ' +
          '`role="grid"` en lecture seule : flèches, Début et Fin déplacent le focus entre les jours.',
      },
    },
  },
} satisfies Meta<typeof MonthCalendar>

export default meta

type Story = StoryObj<typeof meta>

/** 10:422 : décembre 2026, aujourd'hui le 14, « +1 more ». */
export const Default: Story = {}

/** Mois sans absence (navigation vers un mois non renseigné). */
export const Empty: Story = { args: { month: '2027-02', events: [] } }
