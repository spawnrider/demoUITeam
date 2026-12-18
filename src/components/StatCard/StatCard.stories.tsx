import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatCard } from './StatCard.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/StatCard',
  component: StatCard,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'Casual leave',
    value: 8,
    unit: 'days left',
    progress: { value: 4, max: 12, valueText: '4 of 12 days used' },
    caption: '4 of 12 days used',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'compact'] },
    indicator: { control: 'select', options: [undefined, 'approved', 'pending', 'accent', 'brand'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Carte de chiffre clé : solde (4:63), sans barre (4:87), statistique avec point (25:820), solde mobile compact (17:497) et squelette de chargement (9:356). Groupe nommé par le libellé ; `aria-busy` pendant le chargement.',
      },
    },
  },
} satisfies Meta<typeof StatCard>

export default meta

type Story = StoryObj<typeof meta>

export const Balance: Story = {
  decorators: [
    (Story) => (
      <div className={styles.statCardRow}>
        <Story />
      </div>
    ),
  ],
  parameters: { docs: { description: { story: 'Solde « Casual leave » avec barre des jours pris (4:63), 272 × 157.' } } },
}

export const BalanceWithoutBar: Story = {
  args: { label: 'Unpaid leave', value: 2, unit: 'days taken', progress: undefined, caption: 'No yearly limit' },
  decorators: [
    (Story) => (
      <div className={styles.statCardRow}>
        <Story />
      </div>
    ),
  ],
  parameters: { docs: { description: { story: 'Sans quota, donc sans barre (4:87).' } } },
}

export const Stat: Story = {
  args: { label: 'Present', value: '9 days', unit: undefined, indicator: 'approved', progress: undefined, caption: 'Includes today' },
  decorators: [
    (Story) => (
      <div className={styles.statCardWidth}>
        <Story />
      </div>
    ),
  ],
  parameters: { docs: { description: { story: 'Statistique avec point de couleur (25:820) : écart 8, interlignes fixes.' } } },
}

export const Compact: Story = {
  args: { size: 'compact', unit: 'left', caption: undefined, progress: { value: 4, max: 12, valueText: '4 of 12 days used' } },
  decorators: [
    (Story) => (
      <div className={styles.statCardCompactWidth}>
        <Story />
      </div>
    ),
  ],
  parameters: { docs: { description: { story: 'Solde mobile (17:497) : padding 14, valeur 24, barre de 6 px.' } } },
}

export const Loading: Story = {
  args: { loading: true },
  decorators: [
    (Story) => (
      <div className={styles.statCardWidth}>
        <Story />
      </div>
    ),
  ],
  parameters: { docs: { description: { story: 'Squelette (9:356) : 4 blocs progress/track, sans animation (Q8).' } } },
}
