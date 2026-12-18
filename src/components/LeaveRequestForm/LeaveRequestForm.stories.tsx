import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { LeaveRequestForm, type LeaveRequestFormProps } from './LeaveRequestForm.tsx'
import { companyHolidays, insufficientBalanceDraft, leaveRequestDraft, leaveTypes } from '../../mocks/applyForLeave.ts'
import styles from '../stories.module.css'

/** Le formulaire est contrôlé : la story garde la saisie pour rester interactive. */
function StatefulForm(props: LeaveRequestFormProps) {
  const [value, setValue] = useState(props.value)
  return (
    <LeaveRequestForm
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        props.onChange(next)
      }}
    />
  )
}

const meta = {
  title: 'Organismes/LeaveRequestForm',
  component: LeaveRequestForm,
  render: (args) => <StatefulForm {...args} />,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.leaveFormSlot}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    value: leaveRequestDraft,
    leaveTypes,
    holidays: companyHolidays,
    onChange: fn(),
    onSubmit: fn(),
    onCancel: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Formulaire « Leave details » (5:103, 752 px) : type, dates, demi-journée, décompte des jours ouvrés hors ' +
          'week-ends et jours fériés, motif, pièce jointe simulée. Erreur de solde (9:483) : date de fin en erreur, ' +
          'alerte danger, sans pièce jointe, envoi désactivé (Q5). Calculs isolés dans `leaveDays.ts`.',
      },
    },
  },
} satisfies Meta<typeof LeaveRequestForm>

export default meta

type Story = StoryObj<typeof meta>

/** 5:103 : 2 jours ouvrés, envoi possible. */
export const Default: Story = {}

/** 9:483 : 9 jours demandés pour 8 restants. */
export const InsufficientBalance: Story = {
  args: { value: insufficientBalanceDraft },
}

/** Demi-journée sur un seul jour (non dessiné) : 0.5 jour. */
export const HalfDay: Story = {
  args: { value: { ...leaveRequestDraft, endDate: leaveRequestDraft.startDate, halfDay: true } },
}
