import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Switch } from './Switch.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/Switch',
  component: Switch,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { label: 'Casual leave requires approval', onChange: fn() },
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Interrupteur (Toggle on 10:1016). L’état off n’est pas dessiné : fond border/strong et pastille à gauche (Q8). Nom accessible obligatoire.',
      },
    },
  },
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

// Toggle on 10:1016.
export const On: Story = { args: { defaultChecked: true } }

// Off par défaut (Q8).
export const Off: Story = {}

export const Disabled: Story = { args: { defaultChecked: true, disabled: true } }

export const Focus: Story = {
  args: { defaultChecked: true, autoFocus: true },
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600), proposé faute de maquette (Q5).' } } },
}
