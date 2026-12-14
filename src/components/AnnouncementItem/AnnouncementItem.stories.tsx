import type { Meta, StoryObj } from '@storybook/react-vite'
import { AnnouncementItem } from './AnnouncementItem.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/AnnouncementItem',
  component: AnnouncementItem,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <ul className={styles.flushContent}>
          <Story />
        </ul>
      </div>
    ),
  ],
  args: { title: 'Office closed on Friday, 25 Dec', postedOn: '10 Dec', author: 'HR' },
  parameters: {
    docs: {
      description: { component: 'Ligne d’annonce (24:924), `<li>` à placer dans un `<ul>`.' },
    },
  },
} satisfies Meta<typeof AnnouncementItem>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
