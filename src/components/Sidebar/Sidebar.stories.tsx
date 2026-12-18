import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Sidebar } from './Sidebar.tsx'
import { employeeFooterItems, employeeNavItems } from './employeeNav.ts'
import { hrFooterItems, hrNavItems, hrUser } from './hrNav.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/Sidebar',
  component: Sidebar,
  decorators: [
    (Story) => (
      <div className={styles.sidebarFrame}>
        <Story />
      </div>
    ),
  ],
  args: {
    items: employeeNavItems,
    footerItems: employeeFooterItems,
    active: 'dashboard',
    user: { name: 'Priya Nair', role: 'Product designer', initials: 'PN' },
    onUserClick: fn(),
  },
  argTypes: {
    active: { control: 'select', options: [undefined, ...employeeNavItems.map((item) => item.id)] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Sidebar / Employee (22:700), 240 × 900. Les entrées sont passées en prop (`items`, `footerItems`) : la variante HR (22:881) en a d\'autres. `active` reçoit l\'`id` de l\'entrée courante. Élément `<nav>` nommé « Main navigation ».',
      },
    },
  },
} satisfies Meta<typeof Sidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Dashboard: Story = {
  parameters: { docs: { description: { story: 'Active=Dashboard (22:504), instance du dashboard 24:736.' } } },
}

export const MyLeave: Story = {
  args: { active: 'my-leave' },
  parameters: { docs: { description: { story: 'Active=My Leave (22:553).' } } },
}

export const Attendance: Story = {
  args: { active: 'attendance' },
  parameters: { docs: { description: { story: 'Active=Attendance (22:602).' } } },
}

export const Payslips: Story = {
  args: { active: 'payslips' },
  parameters: { docs: { description: { story: 'Active=Payslips (22:651).' } } },
}

export const Documents: Story = {
  args: { active: 'documents' },
  parameters: {
    docs: { description: { story: 'Pas de variante Active=Documents dans Figma (Q10) : même traitement que les autres entrées.' } },
  },
}

export const Focus: Story = {
  args: { active: 'dashboard' },
  play: ({ canvasElement }) => canvasElement.querySelector<HTMLElement>('a[href="#/leave"]')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600), proposé faute de maquette (Q5).' } } },
}

const hrArgs = { items: hrNavItems, footerItems: hrFooterItems, user: hrUser }

export const HrDashboard: Story = {
  args: { ...hrArgs, active: 'dashboard' },
  parameters: { docs: { description: { story: 'Sidebar / HR, Active=Dashboard (22:701). Entrées `hrNav.ts`.' } } },
}

export const HrEmployees: Story = {
  args: { ...hrArgs, active: 'employees' },
  parameters: { docs: { description: { story: 'Sidebar / HR, Active=Employees (22:761).' } } },
}

export const HrLeave: Story = {
  args: { ...hrArgs, active: 'leave' },
  parameters: { docs: { description: { story: 'Sidebar / HR, Active=Leave (22:821), instance des écrans RH (6:77).' } } },
}
