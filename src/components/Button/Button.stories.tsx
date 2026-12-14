import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { iconNames } from '../Icon/glyphs.tsx'
import { Button } from './Button.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/Button',
  component: Button,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <Story />
      </div>
    ),
  ],
  args: { variant: 'primary', children: 'Apply for leave', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'danger'] },
    iconStart: { control: 'select', options: [undefined, ...iconNames] },
    fullWidth: { control: 'boolean' },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Bouton (24:808, 24:855 ; Style guide 23:940, 23:942, 23:944). Seul le focus visible est ajouté : les états hover, pressed et disabled ne sont pas dessinés (Q5).',
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Cancel' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Reject' } }

// Bouton de l'en-tête du dashboard (24:808).
export const WithIcon: Story = { args: { iconStart: 'plus' } }

// « Check out » de la carte Today (24:855), dans la largeur de la carte.
export const FullWidth: Story = {
  args: { fullWidth: true, children: 'Check out' },
  decorators: [
    (Story) => (
      <div className={styles.cardContent}>
        <Story />
      </div>
    ),
  ],
}

export const Focus: Story = {
  args: { autoFocus: true },
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600), proposé faute de maquette (Q5).' } } },
}

export const Submit: Story = { args: { type: 'submit', children: 'Submit request' } }
