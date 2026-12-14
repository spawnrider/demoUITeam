import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { WhoIsOutCard } from './WhoIsOutCard.tsx'
import { AnnouncementsCard } from '../AnnouncementsCard/AnnouncementsCard.tsx'
import { announcements, peopleOut as people } from '../../mocks/dashboard.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/WhoIsOutCard',
  component: WhoIsOutCard,
  decorators: [
    // La story DashboardRow passe `row: true` pour occuper toute la ligne 24:898.
    (Story, { parameters }) => (
      <div className={styles.canvas}>
        <div className={parameters.row ? styles.row2 : styles.cardRow2}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { people, onOpenCalendar: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Carte « Who is out this week » (24:899), 556 px : carte à plat, lien « Team calendar » (24:902) qui appelle `onOpenCalendar` ' +
          '(calendrier hors périmètre, Q10), une ligne `PersonItem` par absent. Lignes non cliquables (Q5).',
      },
    },
  },
} satisfies Meta<typeof WhoIsOutCard>

export default meta

type Story = StoryObj<typeof meta>

/** Les 3 absents du dashboard (24:899). */
export const Default: Story = {}

/** Une seule personne : hauteur naturelle. */
export const SinglePerson: Story = { args: { people: people.slice(0, 1) } }

/** Sans `onOpenCalendar` : en-tête sans lien. */
export const WithoutCalendarLink: Story = { args: { onOpenCalendar: undefined } }

/** Anneau de focus global (brand-600) sur « Team calendar » (Q5). */
export const CalendarLinkFocus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('button')?.focus(),
}

/** Ligne 2 du dashboard (24:898) : Who is out et Announcements, 2 × 556, écart 24, hauteurs naturelles (Q2). */
export const DashboardRow: Story = {
  parameters: { row: true },
  render: (args) => (
    <>
      <WhoIsOutCard {...args} />
      <AnnouncementsCard announcements={announcements} />
    </>
  ),
}
