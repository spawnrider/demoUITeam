import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { NotificationItem } from './NotificationItem.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/NotificationItem',
  component: NotificationItem,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <ul className={`${styles.plainList} ${styles.drawerWidth}`}>
          <Story />
        </ul>
      </div>
    ),
  ],
  args: {
    icon: 'check',
    tone: 'success',
    title: 'Leave request submitted',
    body: 'Casual leave, 18–19 Dec, was sent to Rahul Mehta for approval.',
    time: '2 hours ago',
    unread: true,
  },
  argTypes: {
    tone: { control: 'inline-radio', options: ['success', 'brand', 'neutral', 'danger'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Notification du tiroir (26:1288) : pastille 36 du ton, titre 14 · 600, texte 13, date 12, padding 16/24, bordure basse. Non lue : fond brand/50, pastille sur bg/surface et point brand/600 nommé « Unread ». Avec `onSelect`, la ligne devient un bouton (Q9 : marquer comme lue).',
      },
    },
  },
} satisfies Meta<typeof NotificationItem>

export default meta

type Story = StoryObj<typeof meta>

export const Unread: Story = {
  parameters: { docs: { description: { story: '« Leave request submitted », non lue (26:1288).' } } },
}

export const UnreadBrand: Story = {
  args: {
    icon: 'wallet',
    tone: 'brand',
    title: 'Payslip available',
    body: 'Your November 2026 payslip is ready to download.',
    time: 'Yesterday',
  },
  parameters: { docs: { description: { story: '« Payslip available », non lue (26:1297).' } } },
}

export const Success: Story = {
  args: {
    unread: false,
    title: 'Leave approved',
    body: 'Rahul Mehta approved your Sick leave on 02 Dec.',
    time: '2 Dec',
  },
  parameters: { docs: { description: { story: 'Lue, ton success (26:1307).' } } },
}

export const Brand: Story = {
  args: {
    unread: false,
    icon: 'calendar',
    tone: 'brand',
    title: 'Holiday reminder',
    body: 'The office is closed on Friday, 25 Dec for Christmas Day.',
    time: '10 Dec',
  },
  parameters: { docs: { description: { story: 'Lue, ton brand (26:1315).' } } },
}

export const Neutral: Story = {
  args: {
    unread: false,
    icon: 'file',
    tone: 'neutral',
    title: 'Policy update',
    body: 'Earned leave carry-forward is now up to 10 days.',
    time: '1 Dec',
  },
  parameters: { docs: { description: { story: 'Lue, ton neutral (26:1324).' } } },
}

export const Danger: Story = {
  args: {
    unread: false,
    icon: 'x',
    tone: 'danger',
    title: 'Leave rejected',
    body: 'Casual leave on 12 Sep was rejected: team coverage.',
    time: '10 Sep',
  },
  parameters: { docs: { description: { story: 'Lue, ton danger (26:1333).' } } },
}

export const Selectable: Story = {
  args: { onSelect: fn() },
  play: ({ canvasElement }) => canvasElement.querySelector<HTMLElement>('button')?.focus(),
  parameters: { docs: { description: { story: 'Ligne activable avec anneau de focus global rentré (Q8, Q9).' } } },
}
