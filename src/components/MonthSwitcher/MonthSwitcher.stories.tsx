import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { MonthSwitcher } from './MonthSwitcher.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/MonthSwitcher',
  component: MonthSwitcher,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <Story />
      </div>
    ),
  ],
  args: { month: 'December 2026', onPrevious: fn(), onNext: fn(), onToday: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Sélecteur de mois (M22, 10:402) : `IconButton` ‹ et › (A7), mois 16 · 600 annoncé à chaque changement, bouton secondaire « Today ». ' +
          'Le mois est fourni déjà formaté ; l’état vit dans l’écran.',
      },
    },
  },
} satisfies Meta<typeof MonthSwitcher>

export default meta

type Story = StoryObj<typeof meta>

/** 10:402 : décembre 2026. */
export const Default: Story = {}
