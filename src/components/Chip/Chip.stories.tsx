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
    tone: { control: 'inline-radio', options: ['success', 'brand', 'warning', 'neutral'] },
    weight: { control: 'inline-radio', options: ['medium', 'semibold'] },
    children: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Pastille de texte sans point : ponctualité (24:847), rôle (24:793), statut d’employé ou de pointage (25:864, 25:888, 26:963, 26:1058, 26:1096).',
      },
    },
  },
} satisfies Meta<typeof Chip>

export default meta

type Story = StoryObj<typeof meta>

export const Success: Story = {}
export const Brand: Story = { args: { tone: 'brand', children: 'Employee' } }

// Statut « Active » du tableau des employés (26:963).
export const SuccessStatus: Story = { args: { children: 'Active' } }

// Statut « On leave » (26:1058) : ton brand en 12 · 500.
export const BrandStatus: Story = { args: { tone: 'brand', weight: 'medium', children: 'On leave' } }

// « Late » du journal de pointage (25:888) et « Probation » (26:1096).
export const Warning: Story = { args: { tone: 'warning', children: 'Late' } }
export const WarningProbation: Story = { args: { tone: 'warning', children: 'Probation' } }

// « In progress » du journal de pointage (25:864).
export const Neutral: Story = { args: { tone: 'neutral', children: 'In progress' } }
