import type { Meta, StoryObj } from '@storybook/react-vite'
import { iconNames } from '../Icon/glyphs.tsx'
import { NavItem } from './NavItem.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/NavItem',
  component: NavItem,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.sidebarContent}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { icon: 'calendar', label: 'My Leave', href: '#', active: false },
  argTypes: {
    icon: { control: 'select', options: iconNames },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Entrée de la sidebar (actif 0:693, inactif 0:700), dans la largeur de contenu de la sidebar (208 px). `active` pose `aria-current="page"`. Aucun style hover (Q5).',
      },
    },
  },
} satisfies Meta<typeof NavItem>

export default meta

type Story = StoryObj<typeof meta>

export const Active: Story = { args: { icon: 'grid', label: 'Dashboard', active: true } }
export const Inactive: Story = {}

export const Focus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('a')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600), proposé faute de maquette (Q5).' } } },
}
