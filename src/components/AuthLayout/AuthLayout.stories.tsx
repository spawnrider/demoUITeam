import type { Meta, StoryObj } from '@storybook/react-vite'
import { AuthLayout } from './AuthLayout.tsx'

const meta = {
  title: 'Organismes/AuthLayout',
  component: AuthLayout,
  globals: { viewport: { value: 'desktop' } },
  args: {
    title: 'Leave, attendance and payroll in one calm place.',
    lead: 'Apply for time off, track your hours and download payslips. Managers approve in seconds.',
    footnote: '© 2026 Cadence',
    children: <p>Panneau de formulaire</p>,
  },
  argTypes: { children: { control: false } },
  parameters: {
    docs: {
      description: {
        component:
          'Mise en page de connexion 24:684 : panneau de marque brand/600 (24:685 : logo inverse, trois ' +
          'disques décoratifs, titre, accroche, mention) et panneau de contenu centré (24:697). Sous 1024 px, ' +
          'seul le panneau de contenu reste affiché (Q4).',
      },
    },
  },
} satisfies Meta<typeof AuthLayout>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
