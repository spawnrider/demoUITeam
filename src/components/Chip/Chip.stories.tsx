import type { Meta, StoryObj } from '@storybook/react-vite'
import { Chip } from './Chip.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/Chip',
  component: Chip,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { tone: 'success', children: 'On time' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['success', 'brand'] },
    children: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component: 'Pastille de texte sans point : ponctualité (24:847) ou rôle (24:793).',
      },
    },
  },
} satisfies Meta<typeof Chip>

export default meta

type Story = StoryObj<typeof meta>

export const Success: Story = {}
export const Brand: Story = { args: { tone: 'brand', children: 'Employee' } }
