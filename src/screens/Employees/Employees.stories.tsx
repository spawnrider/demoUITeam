import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Employees } from './Employees.tsx'
import { employees } from '../../mocks/employees.ts'

const meta = {
  title: 'Écrans/Employees',
  component: Employees,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: employees,
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran HR / Employees (26:832), 1440 × 900, données mockées (`src/mocks/employees.ts`, 62 employés). ' +
          'La recherche (nom ou e-mail) et les filtres de département et de statut s’appliquent côté client ; ' +
          'Previous / Next changent de page et sont désactivés aux bornes (Q8). « Export » et « Add employee » ' +
          'sont inertes tant qu’aucun gestionnaire n’est fourni (titre « Non maquetté »).',
      },
    },
  },
} satisfies Meta<typeof Employees>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 26:832 : page 1, « Showing 1–8 of 62 employees ». */
export const Default: Story = {}
