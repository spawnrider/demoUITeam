import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusBadge } from './StatusBadge.tsx'
import { leaveStatuses } from './statuses.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/StatusBadge',
  component: StatusBadge,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { status: 'pending' },
  argTypes: {
    status: { control: 'inline-radio', options: leaveStatuses },
    label: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Statut d’une demande de congé (COMPONENT_SET 1:35). La couleur est toujours accompagnée du libellé.',
      },
    },
  },
} satisfies Meta<typeof StatusBadge>

export default meta

type Story = StoryObj<typeof meta>

export const Pending: Story = {}
export const Approved: Story = { args: { status: 'approved' } }
export const Rejected: Story = { args: { status: 'rejected' } }
export const Cancelled: Story = { args: { status: 'cancelled' } }

export const AllStatuses: Story = {
  render: () => (
    <div className={styles.row}>
      {leaveStatuses.map((status) => (
        <StatusBadge key={status} status={status} />
      ))}
    </div>
  ),
}
