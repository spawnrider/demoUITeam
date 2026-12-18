import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { SearchField } from './SearchField.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/SearchField',
  component: SearchField,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.searchSlot}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { placeholder: 'Search', onChange: fn() },
  argTypes: { variant: { control: 'inline-radio', options: ['default', 'toolbar'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Champ de recherche de la top bar (24:787), 320 px de large dans la top bar, et variante `toolbar` des barres de filtres (26:926, 10:617 : contour border/strong, fond surface). Dans la top bar, la cible de la recherche reste à décider (Q6).',
      },
    },
  },
} satisfies Meta<typeof SearchField>

export default meta

type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const Filled: Story = {
  args: { value: 'Annual leave' },
  parameters: { docs: { description: { story: 'Texte saisi en text-primary (non dessiné dans la maquette).' } } },
}

export const Focus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('input')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global (brand-600) porté par le champ entier (Q5).' } } },
}

// Barre d'outils du tableau des employés (26:926), 300 px sur fond bg/app.
export const Toolbar: Story = {
  args: { variant: 'toolbar', placeholder: 'Search by name or email' },
  decorators: [
    (Story) => (
      <div className={styles.toolbarSearchSlot}>
        <Story />
      </div>
    ),
  ],
}

// Barre d'outils des soldes (10:617), 280 px.
export const ToolbarNarrow: Story = {
  args: { variant: 'toolbar', placeholder: 'Search employee' },
  decorators: [
    (Story) => (
      <div className={styles.toolbarSearchSlotNarrow}>
        <Story />
      </div>
    ),
  ],
}

export const ToolbarFocus: Story = {
  ...Toolbar,
  play: ({ canvasElement }) => canvasElement.querySelector('input')?.focus(),
}
