import type { Meta, StoryObj } from '@storybook/react-vite'
import { AnnouncementsCard } from './AnnouncementsCard.tsx'
import { announcements } from '../../mocks/dashboard.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/AnnouncementsCard',
  component: AnnouncementsCard,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.cardRow2}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { announcements },
  parameters: {
    docs: {
      description: {
        component:
          'Carte « Announcements » (24:921), 556 px : carte à plat, en-tête sans action, une ligne `AnnouncementItem` par annonce. ' +
          'Hauteur naturelle et bordure basse complète (Q1). Lignes non cliquables (Q5).',
      },
    },
  },
} satisfies Meta<typeof AnnouncementsCard>

export default meta

type Story = StoryObj<typeof meta>

/** Les 3 annonces du dashboard (24:921). */
export const Default: Story = {}

/** Une seule annonce : hauteur naturelle. */
export const SingleAnnouncement: Story = { args: { announcements: announcements.slice(0, 1) } }
