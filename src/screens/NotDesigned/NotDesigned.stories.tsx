import type { Meta, StoryObj } from '@storybook/react-vite'
import { NotDesigned } from './NotDesigned.tsx'
import { user } from '../../mocks/dashboard.ts'
import { hrUser } from '../../components/Sidebar/hrNav.ts'
import { employeeNotifications, hrNotifications } from '../../mocks/notifications.ts'

const meta = {
  title: 'Écrans/NotDesigned',
  component: NotDesigned,
  globals: { viewport: { value: 'desktop' } },
  args: {
    title: 'Documents',
    active: 'documents',
    user,
    hasUnreadNotifications: true,
    notifications: employeeNotifications,
  },
  argTypes: { space: { control: 'inline-radio', options: ['employee', 'hr'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Page « Écran non maquetté » de l’app de démo (Q1, hors maquette) : entrées de navigation sans frame ' +
          'côté Employé (Documents, Help and support, Update profile) et côté RH (Dashboard, Attendance, Payroll, ' +
          'Reports, Settings, Help and support). ' +
          '`PageHeader` titré du libellé de l’entrée et `EmptyState`, sans autre élément.',
      },
    },
  },
} satisfies Meta<typeof NotDesigned>

export default meta

type Story = StoryObj<typeof meta>

/** Entrée « Documents » de la sidebar : aucune frame dans la maquette. */
export const Default: Story = {}

/** Entrée « Payroll » de la sidebar RH (22:881) : aucune frame dans la maquette. */
export const Hr: Story = {
  args: {
    title: 'Payroll',
    active: 'payroll',
    space: 'hr',
    user: { name: hrUser.name, initials: hrUser.initials, jobTitle: hrUser.role, role: 'HR admin' },
    notifications: hrNotifications,
  },
}
