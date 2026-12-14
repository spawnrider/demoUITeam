import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { QuickAction } from './QuickAction.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/QuickAction',
  component: QuickAction,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.quickActionWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { icon: 'plus', title: 'Apply for leave', description: 'Plan time off', href: '#apply' },
  argTypes: {
    icon: { control: 'select', options: ['plus', 'clock', 'download', 'user', 'calendar', 'file'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Action rapide (24:813…24:835), 272 px, hauteur naturelle (Q1). `<a>` avec `href`, `<button>` sinon.',
      },
    },
  },
} satisfies Meta<typeof QuickAction>

export default meta

type Story = StoryObj<typeof meta>

export const Link: Story = {}
export const Action: Story = {
  args: { href: undefined, icon: 'clock', title: 'Regularise attendance', description: 'Fix a missed punch', onClick: fn() },
}
export const Focus: Story = {
  play: ({ canvasElement }) => {
    canvasElement.querySelector('a')?.focus()
  },
}

/** Les 4 actions du dashboard (24:812). */
export const AllActions: Story = {
  render: () => (
    <div className={styles.stack}>
      <QuickAction icon="plus" title="Apply for leave" description="Plan time off" href="#apply" />
      <QuickAction icon="clock" title="Regularise attendance" description="Fix a missed punch" href="#attendance" />
      <QuickAction icon="download" title="Download payslip" description="November 2026" href="#payslip" />
      <QuickAction icon="user" title="Update profile" description="Contact and bank details" href="#profile" />
    </div>
  ),
}
