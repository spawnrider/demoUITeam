import type { Meta, StoryObj } from '@storybook/react-vite'
import { Divider } from './Divider.tsx'
import styles from '../stories.module.css'
import local from './Divider.stories.module.css'

const meta = {
  title: 'Atomes/Divider',
  component: Divider,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Séparateur horizontal fluide (5:146) : trait 1 px border/default. Avec `label`, le libellé est centré entre deux traits, écart 12 (« or » 24:728).',
      },
    },
  },
} satisfies Meta<typeof Divider>

export default meta

type Story = StoryObj<typeof meta>

// Trait du formulaire de congé 5:146.
export const Plain: Story = {
  decorators: [
    (Story) => (
      <div className={local.form}>
        <Story />
      </div>
    ),
  ],
}

// « or » du formulaire de connexion 24:728.
export const WithLabel: Story = {
  args: { label: 'or' },
  decorators: [
    (Story) => (
      <div className={local.signIn}>
        <Story />
      </div>
    ),
  ],
}
