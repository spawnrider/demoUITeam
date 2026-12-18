import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { FormField } from './FormField.tsx'
import { Select } from '../Select/Select.tsx'
import { DateInput } from '../DateInput/DateInput.tsx'
import { Textarea } from '../Textarea/Textarea.tsx'
import styles from '../stories.module.css'

const leaveTypes = [
  { value: 'casual', label: 'Casual leave' },
  { value: 'sick', label: 'Sick leave' },
  { value: 'earned', label: 'Earned leave' },
  { value: 'unpaid', label: 'Unpaid leave' },
]

const meta = {
  title: 'Molécules/FormField',
  component: FormField,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.formWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    label: 'Leave type',
    children: <Select options={leaveTypes} defaultValue="casual" onChange={fn()} />,
  },
  parameters: {
    docs: {
      description: {
        component:
          'Champ de formulaire 5:105 : libellé 13 · 500 au-dessus du contrôle, écart 6. Le libellé, l’aide et l’erreur sont reliés au contrôle enfant (`Select`, `TextInput`, `DateInput`, `Textarea`). Aide et message d’erreur ne sont pas dessinés : Caption 12, text/secondary ou danger.',
      },
    },
  },
} satisfies Meta<typeof FormField>

export default meta

type Story = StoryObj<typeof meta>

// « Leave type » 5:105.
export const Default: Story = {}

export const WithHint: Story = {
  args: { label: 'Reason', hint: 'Visible to your manager.', children: <Textarea defaultValue="Family function out of town." /> },
}

// Date de fin en erreur 9:500 : contour 9:501, message non dessiné.
export const WithError: Story = {
  decorators: [
    (Story) => (
      <div className={styles.halfFormWidth}>
        <Story />
      </div>
    ),
  ],
  args: { label: 'End date', error: 'Not enough Casual leave.', children: <DateInput defaultValue="2027-01-08" /> },
}
