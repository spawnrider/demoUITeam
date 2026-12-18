import type { Meta, StoryObj } from '@storybook/react-vite'
import { PersonCell } from './PersonCell.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/PersonCell',
  component: PersonCell,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.row}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { name: 'Priya Nair', initials: 'PN', secondary: 'priya.nair@orbitlabs.in' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Cellule « personne » des tableaux : avatar 32 décoratif, nom 14 · 500, ligne secondaire 12 (département ou e-mail), écart 10. `md` (26:953) a des interlignes 20 / 16, `sm` (6:200) des interlignes auto.',
      },
    },
  },
} satisfies Meta<typeof PersonCell>

export default meta

type Story = StoryObj<typeof meta>

export const WithEmail: Story = {
  parameters: { docs: { description: { story: 'Tableau des employés (26:953).' } } },
}

export const WithDepartment: Story = {
  args: { secondary: 'Design', size: 'sm' },
  parameters: { docs: { description: { story: 'Tableau des demandes (6:200).' } } },
}
