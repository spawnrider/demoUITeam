import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Select } from './Select.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/Select',
  component: Select,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: {
    options: [
      { value: 'casual', label: 'Casual leave' },
      { value: 'sick', label: 'Sick leave' },
      { value: 'earned', label: 'Earned leave' },
    ],
    'aria-label': 'Leave type',
    onChange: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'field'] },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Liste déroulante native habillée (Q8). `field` : contrôle de formulaire 5:107, pleine largeur. `sm` 4:97, `md` 6:407, `lg` 25:806 : filtres à la taille du contenu, libellé 13 · 500 et chevron de 14. Les filtres n’ont pas de libellé visible : `aria-label` obligatoire.',
      },
    },
  },
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

// Control 5:107.
export const Field: Story = {
  decorators: [
    (Story) => (
      <div className={styles.formWidth}>
        <Story />
      </div>
    ),
  ],
}

// « All statuses » 4:97 (carte My applications).
export const Small: Story = {
  args: {
    size: 'sm',
    'aria-label': 'Status',
    options: [
      { value: 'all', label: 'All statuses' },
      { value: 'pending', label: 'Pending' },
    ],
  },
}

// « Status: Pending » 6:407 (barre de filtres de la revue).
export const Medium: Story = {
  args: {
    size: 'md',
    'aria-label': 'Status',
    options: [
      { value: 'pending', label: 'Status: Pending' },
      { value: 'all', label: 'Status: All' },
    ],
  },
}

// « December 2026 » 25:806 (en-tête Attendance).
export const Large: Story = {
  args: {
    size: 'lg',
    'aria-label': 'Month',
    options: [
      { value: '2026-12', label: 'December 2026' },
      { value: '2026-11', label: 'November 2026' },
    ],
  },
}

export const Invalid: Story = { ...Field, args: { invalid: true } }

export const Disabled: Story = { ...Field, args: { disabled: true } }

export const Focus: Story = {
  ...Field,
  args: { autoFocus: true },
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600), proposé faute de maquette (Q5).' } } },
}
