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
  parameters: {
    docs: {
      description: {
        component:
          'Champ de recherche de la top bar (24:787), 320 px de large dans la top bar. Apparence seulement : la cible de la recherche reste à décider (Q6).',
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
