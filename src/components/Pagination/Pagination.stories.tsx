import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Pagination } from './Pagination.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/Pagination',
  component: Pagination,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.tableFooterWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { from: 9, to: 16, total: 62, unit: 'employees', onPrevious: fn(), onNext: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Pied de tableau (10:908), 1134 px. Previous / Next désactivés aux bornes (état non dessiné, Q8 : opacité `--opacity-disabled`). Élément `<nav>` nommé « Pagination ».',
      },
    },
  },
} satisfies Meta<typeof Pagination>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: 'Page intermédiaire : les deux boutons sont actifs.' } } },
}

export const FirstPage: Story = {
  args: { from: 1, to: 8 },
  parameters: { docs: { description: { story: '« Showing 1–8 of 62 employees » (10:908) : Previous désactivé.' } } },
}

export const LastPage: Story = {
  args: { from: 57, to: 62 },
  parameters: { docs: { description: { story: 'Dernière page : Next désactivé.' } } },
}
