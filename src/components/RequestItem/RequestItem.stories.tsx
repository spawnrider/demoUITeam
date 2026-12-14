import type { Meta, StoryObj } from '@storybook/react-vite'
import { RequestItem } from './RequestItem.tsx'
import { leaveStatuses } from '../StatusBadge/statuses.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/RequestItem',
  component: RequestItem,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <ul className={styles.cardContent}>
          <Story />
        </ul>
      </div>
    ),
  ],
  args: { leaveType: 'Casual leave', dateLabel: '18–19 Dec', durationLabel: '2 days', status: 'pending' },
  argTypes: { status: { control: 'inline-radio', options: leaveStatuses } },
  parameters: {
    docs: {
      description: { component: 'Ligne de demande de congé (24:883), `<li>` à placer dans un `<ul>`.' },
    },
  },
} satisfies Meta<typeof RequestItem>

export default meta

type Story = StoryObj<typeof meta>

export const Pending: Story = {}
export const Approved: Story = {
  args: { leaveType: 'Sick leave', dateLabel: '02 Dec', durationLabel: '1 day', status: 'approved' },
}
export const Rejected: Story = { args: { status: 'rejected' } }
export const Cancelled: Story = { args: { status: 'cancelled' } }
