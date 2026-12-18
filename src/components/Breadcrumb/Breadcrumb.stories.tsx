import type { Meta, StoryObj } from '@storybook/react-vite'
import { Breadcrumb } from './Breadcrumb.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/Breadcrumb',
  component: Breadcrumb,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.row}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    items: [{ label: 'My leave', href: '#/leave' }, { label: 'Apply for leave' }],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Fil d\'Ariane (5:97) : parents en lien text-secondary, séparateur « / » décoratif, page courante `aria-current="page"`. Élément `<nav>` nommé « Breadcrumb ».',
      },
    },
  },
} satisfies Meta<typeof Breadcrumb>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: '« My leave / Apply for leave » (5:97).' } } },
}

export const ThreeLevels: Story = {
  args: {
    items: [{ label: 'Leave', href: '#/hr/leave' }, { label: 'All leave requests', href: '#/hr/leave/requests' }, { label: 'Review request' }],
  },
  parameters: { docs: { description: { story: 'Trois niveaux : même traitement pour chaque parent (non dessiné).' } } },
}

export const Focus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector<HTMLElement>('a')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global sur le lien parent (Q8).' } } },
}
