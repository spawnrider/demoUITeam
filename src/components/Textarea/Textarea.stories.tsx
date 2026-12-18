import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Textarea } from './Textarea.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/Textarea',
  component: Textarea,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.formWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { 'aria-label': 'Reason', onChange: fn() },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Zone de texte : 88 px (« Reason » 5:136) ou 72 px (`sm`, commentaire de revue 6:579), sans poignée de redimensionnement (non dessinée). Erreur non dessinée : style du champ de date en erreur (Q6).',
      },
    },
  },
} satisfies Meta<typeof Textarea>

export default meta

type Story = StoryObj<typeof meta>

// « Reason » 5:136.
export const Default: Story = { args: { defaultValue: 'Family function out of town.' } }

// Commentaire de revue 6:579.
export const SmallPlaceholder: Story = {
  decorators: [
    (Story) => (
      <div className={styles.reviewWidth}>
        <Story />
      </div>
    ),
  ],
  args: { size: 'sm', 'aria-label': 'Comment', placeholder: 'Add a comment (required to reject)', required: true },
}

// Q6 : commentaire vide au rejet.
export const Invalid: Story = { ...SmallPlaceholder, args: { ...SmallPlaceholder.args, invalid: true } }

export const Disabled: Story = { args: { ...Default.args, disabled: true } }

export const Focus: Story = {
  args: { ...Default.args, autoFocus: true },
  parameters: { docs: { description: { story: 'Anneau de focus global (Q5).' } } },
}
