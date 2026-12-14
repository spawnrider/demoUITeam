import type { Meta, StoryObj } from '@storybook/react-vite'
import { PersonItem } from './PersonItem.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/PersonItem',
  component: PersonItem,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <ul className={styles.flushContent}>
          <Story />
        </ul>
      </div>
    ),
  ],
  args: { name: 'Vikram Shah', initials: 'VS', leaveType: 'Sick leave', dateLabel: '14–15 Dec' },
  parameters: {
    docs: {
      description: { component: 'Ligne « Who is out this week » (24:903), `<li>` à placer dans un `<ul>`.' },
    },
  },
} satisfies Meta<typeof PersonItem>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
