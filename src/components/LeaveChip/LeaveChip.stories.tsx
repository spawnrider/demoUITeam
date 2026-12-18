import type { Meta, StoryObj } from '@storybook/react-vite'
import { LeaveChip } from './LeaveChip.tsx'
import styles from './LeaveChip.stories.module.css'

const meta = {
  title: 'Molécules/LeaveChip',
  component: LeaveChip,
  decorators: [
    (Story) => (
      <div className={styles.cell}>
        <Story />
      </div>
    ),
  ],
  args: { type: 'casual', label: 'Neha J.', description: 'Casual leave' },
  argTypes: {
    type: { control: 'inline-radio', options: ['casual', 'sick', 'earned', 'holiday'] },
    pending: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Puce du calendrier d’équipe (M20, 10:449) : pleine largeur de la cellule, 11 · 500, couleurs `type/*`. ' +
          'Demande en attente : contour pointillé (10:502). `description` est lue par les lecteurs d’écran seulement.',
      },
    },
  },
} satisfies Meta<typeof LeaveChip>

export default meta

type Story = StoryObj<typeof meta>

/** 10:458 : congé casual approuvé. */
export const Casual: Story = {}
/** 10:449 : congé maladie. */
export const Sick: Story = { args: { type: 'sick', label: 'Kavya M.', description: 'Sick leave' } }
/** Earned approuvé. */
export const Earned: Story = { args: { type: 'earned', label: 'Meera I.', description: 'Earned leave' } }
/** 10:539 : jour férié. */
export const Holiday: Story = { args: { type: 'holiday', label: 'Christmas Day', description: 'Holiday' } }
/** 10:491 : casual en attente. */
export const CasualPending: Story = { args: { label: 'Rohan K.', pending: true } }
/** 10:502 : earned en attente. */
export const EarnedPending: Story = {
  args: { type: 'earned', label: 'Meera I.', description: 'Earned leave', pending: true },
}
