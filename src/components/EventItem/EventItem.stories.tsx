import type { Meta, StoryObj } from '@storybook/react-vite'
import { EventItem } from './EventItem.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/EventItem',
  component: EventItem,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <ul className={`${styles.plainList} ${styles.upcomingWidth}`}>
          <Story />
        </ul>
      </div>
    ),
  ],
  args: {
    day: 18,
    month: 'Dec',
    dateLabel: '18 December 2026',
    title: 'Casual leave · 2 days',
    subtitle: 'Pending approval',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Ligne d\'événement de la carte « Upcoming » (4:180) : DateTile 48, titre 14 · 500, sous-titre 12, padding 14/20, bordure haute. Élément `<li>`.',
      },
    },
  },
} satisfies Meta<typeof EventItem>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: '« Casual leave · 2 days » le 18 décembre (4:180).' } } },
}

export const List: Story = {
  render: (args) => (
    <>
      <EventItem {...args} />
      <EventItem day={25} month="Dec" dateLabel="25 December 2026" title="Christmas Day" subtitle="Company holiday" />
    </>
  ),
  parameters: { docs: { description: { story: 'Plusieurs lignes : chacune porte sa bordure haute.' } } },
}
