import type { Meta, StoryObj } from '@storybook/react-vite'
import { ApplicationCard } from './ApplicationCard.tsx'
import { leaveStatuses } from '../StatusBadge/statuses.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/ApplicationCard',
  component: ApplicationCard,
  decorators: [
    // Interligne automatique d'Inter de l'écran mobile, posé par MobileShell (tokens.css).
    (Story) => (
      <div className={styles.canvas} data-leading="auto">
        <ul className={`${styles.mobileContent} ${styles.plainList}`}>
          <Story />
        </ul>
      </div>
    ),
  ],
  args: { leaveType: 'Casual leave', dateLabel: '18–19 Dec 2026', durationLabel: '2 days', status: 'pending' },
  argTypes: { status: { control: 'inline-radio', options: leaveStatuses } },
  parameters: {
    docs: {
      description: {
        component: 'Carte de demande de l’écran mobile My Leave (17:532), `<li>` à placer dans un `<ul>`.',
      },
    },
  },
} satisfies Meta<typeof ApplicationCard>

export default meta

type Story = StoryObj<typeof meta>

export const Pending: Story = {}
export const Approved: Story = {
  args: { leaveType: 'Sick leave', dateLabel: '02 Dec 2026', durationLabel: '1 day', status: 'approved' },
}
export const Rejected: Story = {
  args: { leaveType: 'Casual leave', dateLabel: '12 Sep 2026', durationLabel: '1 day', status: 'rejected' },
}
export const Cancelled: Story = {
  args: { status: 'cancelled' },
  parameters: { docs: { description: { story: 'Statut du Status badge (1:35) non dessiné sur mobile.' } } },
}
