import type { Meta, StoryObj } from '@storybook/react-vite'
import { NetPayCard } from './NetPayCard.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/NetPayCard',
  component: NetPayCard,
  decorators: [
    // Carte de 340 × 362, hauteur étirée par la rangée de l'écran (25:1071).
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.netPayCardSlot}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    label: 'Net pay, November',
    amount: '₹62,400',
    rows: [
      { label: 'Year to date earned', value: '₹8,58,000' },
      { label: 'Tax deducted so far', value: '₹1,17,920' },
      { label: 'Bank account', value: 'HDFC ····4417' },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Carte inverse « Net pay » (25:1112) : intitulé, montant Display / 32, puis lignes clé-valeur inverses ' +
          'poussées en bas de la carte quand la rangée l’étire.',
      },
    },
  },
} satisfies Meta<typeof NetPayCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: 'Net de novembre 2026 (25:1112).' } } },
}
