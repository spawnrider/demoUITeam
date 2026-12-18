import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { TextInput } from './TextInput.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/TextInput',
  component: TextInput,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.signInWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { 'aria-label': 'Work email', onChange: fn() },
  argTypes: {
    type: { control: 'inline-radio', options: ['text', 'email', 'password'] },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Champ texte de la connexion : icône de tête 24:704, icône et action de fin 24:711. Un champ `password` affiche le bouton « eye » (Show password, `aria-pressed`) qui montre ou masque la saisie.',
      },
    },
  },
} satisfies Meta<typeof TextInput>

export default meta

type Story = StoryObj<typeof meta>

// E-mail 24:704.
export const WithIcon: Story = { args: { type: 'email', iconStart: 'mail', defaultValue: 'priya.nair@orbitlabs.in' } }

// Mot de passe 24:711.
export const Password: Story = {
  args: { type: 'password', iconStart: 'lock', 'aria-label': 'Password', defaultValue: 'cadence-26' },
}

export const Placeholder: Story = { args: { type: 'email', iconStart: 'mail', placeholder: 'name@company.com' } }

export const Invalid: Story = { args: { ...WithIcon.args, invalid: true } }

export const Disabled: Story = { args: { ...WithIcon.args, disabled: true } }

export const Focus: Story = {
  args: { ...WithIcon.args, autoFocus: true },
  parameters: { docs: { description: { story: 'Anneau de focus global porté par tout le champ (Q5).' } } },
}
