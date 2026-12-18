import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarLegend } from './CalendarLegend.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/CalendarLegend',
  component: CalendarLegend,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <Story />
      </div>
    ),
  ],
  args: {
    items: [
      { type: 'casual', label: 'Casual' },
      { type: 'sick', label: 'Sick' },
      { type: 'earned', label: 'Earned' },
      { type: 'holiday', label: 'Holiday' },
    ],
    note: 'Dashed = pending',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Légende du calendrier d’équipe (M21, 10:383) : `Dot` 10 px contourés (A5) et libellés 13 · 400, écart 16, puis une mention libre.',
      },
    },
  },
} satisfies Meta<typeof CalendarLegend>

export default meta

type Story = StoryObj<typeof meta>

/** 10:383 : 4 types et « Dashed = pending ». */
export const Default: Story = {}
