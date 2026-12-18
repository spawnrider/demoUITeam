import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { EmployeeDashboard } from './EmployeeDashboard.tsx'
import { employeeDashboard } from '../../mocks/dashboard.ts'

const meta = {
  title: 'Écrans/EmployeeDashboard',
  component: EmployeeDashboard,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: employeeDashboard,
    onApplyForLeave: fn(),
    onCheckOut: fn(),
    onViewAllBalances: fn(),
    onViewAllRequests: fn(),
    onOpenTeamCalendar: fn(),
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran Employee / Dashboard (24:735), 1440 × 900, données mockées (`src/mocks/dashboard.ts`). ' +
          'Salutation et date viennent des données (Q9). Les liens « View all » et « Team calendar » ne sont affichés ' +
          'que si leur gestionnaire est fourni ; leurs cibles et celles des actions rapides restent factices (Q10).',
      },
    },
  },
} satisfies Meta<typeof EmployeeDashboard>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 24:735 : Priya Nair, pointée à 09:12, 3 soldes, 2 demandes, 3 absents, 3 annonces. */
export const Default: Story = {}

/** Sans notification non lue : la cloche n'a pas de point. */
export const NoUnreadNotifications: Story = {
  args: {
    data: {
      ...employeeDashboard,
      hasUnreadNotifications: false,
      notifications: employeeDashboard.notifications?.map((notification) => ({ ...notification, unread: false })),
    },
  },
}

/** À préciser (Q9) : listes vides, les cartes n'affichent que leur en-tête. Non dessiné. */
export const EmptyLists: Story = {
  args: {
    data: { ...employeeDashboard, requests: [], nextStep: undefined, peopleOut: [], announcements: [] },
  },
}
