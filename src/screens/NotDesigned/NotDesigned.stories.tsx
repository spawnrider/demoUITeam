import type { Meta, StoryObj } from '@storybook/react-vite'
import { NotDesigned } from './NotDesigned.tsx'
import { user } from '../../mocks/dashboard.ts'
import { employeeNotifications } from '../../mocks/notifications.ts'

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
  argTypes: { reason: { control: 'select', options: ['not-designed', 'not-integrated'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Page « Écran non maquetté » de l’app de démo (Q1, hors maquette) : entrées de navigation sans frame ' +
          '(Documents, Help and support, Update profile) et écrans RH pas encore intégrés (Team calendar). ' +
          '`PageHeader` titré du libellé de l’entrée et `EmptyState`, sans autre élément.',
      },
    },
  },
} satisfies Meta<typeof NotDesigned>

export default meta

type Story = StoryObj<typeof meta>

/** Entrée « Documents » de la sidebar : aucune frame dans la maquette. */
export const Default: Story = {}

/** « Team calendar » du dashboard : frame du lot RH (10:320), pas encore intégrée. */
export const NotIntegrated: Story = {
  args: { title: 'Team calendar', active: undefined, reason: 'not-integrated' },
}
