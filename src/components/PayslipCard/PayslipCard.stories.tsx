import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { PayslipCard } from './PayslipCard.tsx'
import { payslips } from '../../mocks/payslips.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/PayslipCard',
  component: PayslipCard,
  decorators: [
    // Largeur de la carte dans l'écran Payslips (25:1072, 772 px).
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.payslipCardWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    month: 'November 2026',
    paidOn: '30 Nov 2026',
    earnings: payslips.latest.earnings,
    deductions: payslips.latest.deductions,
    onDownload: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Dernier bulletin (25:1072) : mois, date de paiement, « Download PDF », puis *Earnings* et *Deductions* ' +
          'sur 2 colonnes avec leur total calculé. Sans `onDownload`, le bouton reste inerte (Q8).',
      },
    },
  },
} satisfies Meta<typeof PayslipCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: 'Bulletin de novembre 2026 (25:1072).' } } },
}
