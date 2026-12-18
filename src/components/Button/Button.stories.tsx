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
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    iconStart: { control: 'select', options: [undefined, ...iconNames] },
    fullWidth: { control: 'boolean' },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Bouton (24:808, 24:855 ; Style guide 23:940, 23:942, 23:944 ; écrans 6:192, 6:582, 9:524, 17:525, 25:810). Tailles sm / md / lg, état désactivé (opacité 0.45). Secondaire et danger sur fond surface (Q11). Seul le focus visible est ajouté : hover et pressed ne sont pas dessinés (Q5).',
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Cancel' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Reject' } }

// « Reject » du panneau de revue (6:582) : texte et icône status/rejected-fg.
export const DangerWithIcon: Story = { args: { variant: 'danger', iconStart: 'x', children: 'Reject' } }

// « Regularise » (25:810) : secondaire sur fond surface avec icône.
export const SecondaryWithIcon: Story = { args: { variant: 'secondary', iconStart: 'clock', children: 'Regularise' } }

// Actions de ligne du tableau des demandes (6:191) : Approve (6:192) et Reject (6:196) en taille sm.
export const Small: Story = { args: { size: 'sm', iconStart: 'check', children: 'Approve' } }
export const SmallSecondary: Story = { args: { size: 'sm', variant: 'secondary', iconStart: 'x', children: 'Reject' } }

export const SmallRowActions: Story = {
  render: (args) => (
    <div className={styles.row} data-testid="row-actions">
      <Button {...args} size="sm" iconStart="check">
        Approve
      </Button>
      <Button {...args} size="sm" variant="secondary" iconStart="x">
        Reject
      </Button>
    </div>
  ),
}

// « Apply for leave » mobile (17:525), pleine largeur dans l'écran de 390 px.
export const Large: Story = {
  args: { size: 'lg', iconStart: 'plus', fullWidth: true },
  decorators: [
    (Story) => (
      <div className={styles.mobileContent}>
        <Story />
      </div>
    ),
  ],
}

// « Submit request » désactivé (9:524), solde insuffisant.
export const Disabled: Story = { args: { disabled: true, children: 'Submit request', type: 'submit' } }
export const DisabledSecondary: Story = { args: { disabled: true, variant: 'secondary', children: 'Cancel' } }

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
