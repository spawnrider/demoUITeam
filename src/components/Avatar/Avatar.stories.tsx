import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './Avatar.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/Avatar',
  component: Avatar,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { initials: 'PN', name: 'Priya Nair', size: 32 },
  argTypes: {
    size: { control: 'inline-radio', options: [32, 36, 40] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Initiales sur disque brand-50 (24:800, 0:727, 23:957). `name` donne le nom accessible (`role="img"`).',
      },
    },
  },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const Size32: Story = {}
export const Size36: Story = { args: { size: 36 } }
export const Size40: Story = { args: { size: 40 } }
