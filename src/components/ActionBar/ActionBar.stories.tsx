import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { ActionBar } from './ActionBar.tsx'
import { Button } from '../Button/Button.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/ActionBar',
  component: ActionBar,
  decorators: [
    // Interligne automatique d'Inter de l'écran mobile, posé par MobileShell (tokens.css).
    (Story) => (
      <div className={styles.mobileWidth} data-leading="auto">
        <Story />
      </div>
    ),
  ],
  args: {
    children: (
      <Button size="lg" fullWidth type="submit" onClick={fn()}>
        Submit request
      </Button>
    ),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Barre d’action du bas des écrans mobiles (17:627), à la place de la barre d’onglets : padding 16, bordure haute, action principale pleine largeur (17:628).',
      },
    },
  },
} satisfies Meta<typeof ActionBar>

export default meta

type Story = StoryObj<typeof meta>

export const Submit: Story = {}

export const Disabled: Story = {
  args: {
    children: (
      <Button size="lg" fullWidth type="submit" disabled>
        Submit request
      </Button>
    ),
  },
  parameters: { docs: { description: { story: 'Bouton désactivé (opacité 0.45, 9:524), par exemple quand le solde est insuffisant.' } } },
}
