import type { Meta, StoryObj } from '@storybook/react-vite'
import { DateTile } from './DateTile.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/DateTile',
  component: DateTile,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { day: 18, month: 'Dec', label: '18 December 2026' },
  parameters: {
    docs: {
      description: {
        component:
          'Pavé date des événements à venir (4:181) : 48 × 48, brand/50, rayon 8, jour 16 · 600 et mois 10 · 500 en majuscules. Lu comme une image nommée par la date complète.',
      },
    },
  },
} satisfies Meta<typeof DateTile>

export default meta

type Story = StoryObj<typeof meta>

// 4:181.
export const Default: Story = {}

// Jour à un chiffre (centrage).
export const SingleDigit: Story = { args: { day: 1, month: 'Jan', label: '1 January 2027' } }
