import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button/Button.tsx'
import { EmptyState } from './EmptyState.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/EmptyState',
  component: EmptyState,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.emptyCard}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    icon: 'calendar-empty',
    title: 'No applications yet',
    description: 'When you apply for leave, your requests and their status will appear here.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'État vide (M9, 9:266) : pastille 56 `brand/50` + icône 24, titre 16 · 600, texte 14 centré (320 px au plus), action, padding 48/24, écart 12. La story le place dans la carte « My applications » (9:263, 750 px, bordure haute).',
      },
    },
  },
} satisfies Meta<typeof EmptyState>

export default meta

type Story = StoryObj<typeof meta>

export const WithAction: Story = {
  args: { action: <Button iconStart="plus">Apply for leave</Button> },
  parameters: { docs: { description: { story: '« No applications yet » avec « Apply for leave » (9:266).' } } },
}

export const WithoutAction: Story = {
  parameters: { docs: { description: { story: 'Sans action (page « Écran non maquetté », Q1).' } } },
}
