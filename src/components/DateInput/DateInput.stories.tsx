import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { DateInput } from './DateInput.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/DateInput',
  component: DateInput,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.halfFormWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { 'aria-label': 'Start date', defaultValue: '2026-12-28', onChange: fn() },
  argTypes: { invalid: { control: 'boolean' }, disabled: { control: 'boolean' } },
  parameters: {
    docs: {
      description: {
        component:
          'Champ de date 5:114 : `input type="date"` natif habillé (Q8), icône calendrier de 16. Le format affiché suit la langue du navigateur ; la maquette montre « 28 Dec 2026 ». Erreur 9:501 : contour 1.5 px danger.',
      },
    },
  },
} satisfies Meta<typeof DateInput>

export default meta

type Story = StoryObj<typeof meta>

// « 28 Dec 2026 » 5:114.
export const Default: Story = {}

// « 08 Jan 2027 » 9:501.
export const Invalid: Story = { args: { 'aria-label': 'End date', defaultValue: '2027-01-08', invalid: true } }

export const Empty: Story = { args: { defaultValue: undefined } }

export const Disabled: Story = { args: { disabled: true } }

export const Focus: Story = {
  args: { autoFocus: true },
  parameters: { docs: { description: { story: 'Anneau de focus global (Q5).' } } },
}
