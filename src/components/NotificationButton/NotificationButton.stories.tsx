import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { NotificationButton } from './NotificationButton.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/NotificationButton',
  component: NotificationButton,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { hasUnread: true, onClick: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Cloche de la top bar (24:795) et point de notification non lue (24:798). Le nom accessible change avec `hasUnread`.',
      },
    },
  },
} satisfies Meta<typeof NotificationButton>

export default meta

type Story = StoryObj<typeof meta>

export const Unread: Story = {}
export const Read: Story = { args: { hasUnread: false } }

export const Focus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('button')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600), proposé faute de maquette (Q5).' } } },
}
