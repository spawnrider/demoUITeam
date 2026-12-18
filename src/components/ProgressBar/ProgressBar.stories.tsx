import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressBar } from './ProgressBar.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/ProgressBar',
  component: ProgressBar,
  // Barre fluide : placée dans la largeur de contenu de la carte Today (24:852, 321 px).
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.cardContent}>
          <Story />
        </div>
      </div>
    ),
  ],
  // « 3h 05m of 8h worked » (24:854), en minutes.
  args: { value: 185, max: 480, label: 'Worked today', valueText: '3h 05m of 8h worked' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 480, step: 1 } },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    tone: { control: 'inline-radio', options: ['default', 'danger'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Barre de progression (24:852, 24:853) et mini-barre des soldes (`size="sm"`, 10:655), ton `danger` pour un solde faible : `role="progressbar"`, `aria-valuenow`, nom accessible via `label`.',
      },
    },
  },
} satisfies Meta<typeof ProgressBar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Empty: Story = { args: { value: 0, valueText: undefined } }
export const Full: Story = { args: { value: 480, valueText: undefined } }
// Solde de congés (24:865) : 8 jours restants sur 12.
export const Balance: Story = { args: { value: 8, max: 12, label: 'Casual leave', valueText: '8 of 12 days' } }

// Mini-barre du tableau des soldes (10:655) : 8 jours restants sur 12, 64 × 4.
export const Small: Story = { args: { size: 'sm', value: 8, max: 12, label: 'Casual leave', valueText: '8 of 12 days' } }

// Solde faible (10:545) : remplissage status/rejected-fg.
export const SmallDanger: Story = {
  args: { size: 'sm', tone: 'danger', value: 1, max: 12, label: 'Casual leave', valueText: '1 of 12 days' },
}

export const Danger: Story = { args: { tone: 'danger', value: 1, max: 12, label: 'Casual leave', valueText: '1 of 12 days' } }
