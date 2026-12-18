import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { UpcomingCard } from './UpcomingCard.tsx'
import { Button } from '../Button/Button.tsx'
import { upcomingEvents } from '../../mocks/myLeave.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/UpcomingCard',
  component: UpcomingCard,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.upcomingWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { events: upcomingEvents },
  parameters: {
    docs: {
      description: {
        component:
          'Carte d’événements à venir (O6, 4:177, 360 px) : en-tête 16/20 puis EventItem à bordure haute. ' +
          'Pied optionnel (« Add holiday », 10:1067) et chargement (9:295, 2 lignes de squelettes).',
      },
    },
  },
} satisfies Meta<typeof UpcomingCard>

export default meta

type Story = StoryObj<typeof meta>

/** « Upcoming » 4:177 : demande en attente et 2 jours fériés. */
export const Default: Story = {}

/** Chargement 9:295. */
export const Loading: Story = {
  args: { loading: true },
}

/** Jours fériés 10:1067 : lignes compactes et pied avec bouton secondaire pleine largeur (Leave policy, S20). */
export const WithFooter: Story = {
  args: {
    title: 'Company holidays 2026',
    size: 'sm',
    footer: (
      <Button variant="secondary" iconStart="plus" fullWidth onClick={fn()}>
        Add holiday
      </Button>
    ),
  },
}
