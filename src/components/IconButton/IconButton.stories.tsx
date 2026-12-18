import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { iconNames } from '../Icon/glyphs.tsx'
import { IconButton } from './IconButton.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/IconButton',
  component: IconButton,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <Story />
      </div>
    ),
  ],
  args: { icon: 'chevron-left', label: 'Previous month', variant: 'outline', onClick: fn() },
  argTypes: {
    icon: { control: 'select', options: iconNames },
    variant: { control: 'inline-radio', options: ['outline', 'ghost'] },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Bouton icône sans libellé visible ; `label` donne son nom accessible (obligatoire). outline : 36 × 36, contour border/strong (‹ › 10:403) · ghost : 32 × 32, icône 18 text/secondary (fermeture du tiroir 26:1274). Hover et pressed non dessinés (Q5).',
      },
    },
  },
} satisfies Meta<typeof IconButton>

export default meta

type Story = StoryObj<typeof meta>

// Mois précédent / suivant 10:403, 10:408.
export const Outline: Story = {}
export const OutlineNext: Story = { args: { icon: 'chevron-right', label: 'Next month' } }

// Téléchargement d'un bulletin (historique des Payslips 25:989).
export const OutlineDownload: Story = { args: { icon: 'download', label: 'Download payslip' } }

// Fermeture du tiroir de notifications 26:1274, sur fond surface.
export const Ghost: Story = {
  args: { icon: 'x', label: 'Close', variant: 'ghost' },
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
}

export const Disabled: Story = { args: { disabled: true } }

export const Focus: Story = {
  args: { autoFocus: true },
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600), proposé faute de maquette (Q5).' } } },
}
