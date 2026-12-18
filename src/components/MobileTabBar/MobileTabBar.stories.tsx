import type { Meta, StoryObj } from '@storybook/react-vite'
import { MobileTabBar } from './MobileTabBar.tsx'
import { employeeMobileNavItems } from './employeeMobileNav.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/MobileTabBar',
  component: MobileTabBar,
  decorators: [
    (Story) => (
      <div className={styles.mobileWidth}>
        <Story />
      </div>
    ),
  ],
  args: { items: employeeMobileNavItems, active: 'leave' },
  argTypes: {
    active: { control: 'inline-radio', options: [undefined, ...employeeMobileNavItems.map((item) => item.id)] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Barre d’onglets du bas des écrans mobiles (17:560) : 4 onglets de même largeur, icône 22 et libellé 11. L’onglet courant porte `aria-current="page"` (brand-600, 11 · 600).',
      },
    },
  },
} satisfies Meta<typeof MobileTabBar>

export default meta

type Story = StoryObj<typeof meta>

export const Leave: Story = {}
export const Home: Story = { args: { active: 'home' } }
export const Attendance: Story = { args: { active: 'attendance' } }
export const Profile: Story = { args: { active: 'profile' } }

export const TabFocus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('a')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600) sur un onglet, proposé faute de maquette (Q5).' } } },
}
