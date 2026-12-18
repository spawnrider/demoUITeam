import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Checkbox } from './Checkbox.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/Checkbox',
  component: Checkbox,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { label: 'Keep me signed in', size: 18, onChange: fn() },
  argTypes: {
    size: { control: 'inline-radio', options: [16, 18] },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Case à cocher native habillée (vide 5:127, cochée 24:721). 18 px par défaut (Q12). Focus : anneau global reporté sur la case ; désactivé non dessiné, opacité --opacity-disabled.',
      },
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Unchecked: Story = {}

// « Keep me signed in » 24:720.
export const Checked: Story = { args: { defaultChecked: true } }

// « Half day » 5:126 : case de 16 px.
export const Small: Story = { args: { size: 16, label: 'Half day' } }
export const SmallChecked: Story = { args: { size: 16, label: 'Half day', defaultChecked: true } }

export const Disabled: Story = { args: { disabled: true } }
export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } }

export const Focus: Story = {
  args: { autoFocus: true },
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600), proposé faute de maquette (Q5).' } } },
}
