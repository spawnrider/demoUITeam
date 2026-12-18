import type { Meta, StoryObj } from '@storybook/react-vite'
import { FiltersBar } from './FiltersBar.tsx'
import { SearchField } from '../SearchField/SearchField.tsx'
import { Select } from '../Select/Select.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/FiltersBar',
  component: FiltersBar,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.pageWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { label: 'Filters', children: null },
  argTypes: { children: { control: false } },
  parameters: {
    docs: {
      description: {
        component:
          'Barre de filtres au-dessus d’un tableau (6:406, 10:616, 26:925) : slots `SearchField variant="toolbar"` et `Select`, écart 8. Le filtrage se fait côté client (Q8).',
      },
    },
  },
} satisfies Meta<typeof FiltersBar>

export default meta

type Story = StoryObj<typeof meta>

const option = (label: string) => [{ value: label, label }]

/** « All leave requests » (6:406) : 4 filtres md. */
export const Filters: Story = {
  args: {
    label: 'Filter requests',
    children: (
      <>
        <Select size="md" aria-label="Status" options={option('Status: Pending')} />
        <Select size="md" aria-label="Department" options={option('Department')} />
        <Select size="md" aria-label="Leave type" options={option('Leave type')} />
        <Select size="md" aria-label="Date range" options={option('Date range')} />
      </>
    ),
  },
}

/** « Employees » (26:925) : recherche de 300 et 2 filtres lg. */
export const Toolbar: Story = {
  args: {
    label: 'Filter employees',
    children: (
      <>
        <SearchField variant="toolbar" placeholder="Search by name or email" />
        <Select size="lg" aria-label="Department" options={option('All departments')} />
        <Select size="lg" aria-label="Status" options={option('All statuses')} />
      </>
    ),
  },
}

/** « Leave balances » (10:616) : recherche de 280 et 2 filtres md. */
export const ToolbarNarrow: Story = {
  args: {
    label: 'Filter balances',
    searchWidth: 280,
    children: (
      <>
        <SearchField variant="toolbar" placeholder="Search employee" />
        <Select size="md" aria-label="Department" options={option('All departments')} />
        <Select size="md" aria-label="Year" options={option('Year: 2026')} />
      </>
    ),
  },
}
