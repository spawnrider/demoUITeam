import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { Tabs, type TabsProps } from './Tabs.tsx'
import styles from '../stories.module.css'

// Onglets contrôlés : la story garde la sélection pour que le clic et le clavier soient visibles.
function ControlledTabs(props: TabsProps) {
  const [value, setValue] = useState(props.value)
  return (
    <Tabs
      {...props}
      value={value}
      onChange={(id) => {
        setValue(id)
        props.onChange(id)
      }}
    />
  )
}

const meta = {
  title: 'Molécules/Tabs',
  component: Tabs,
  render: (args) => <ControlledTabs {...args} />,
  args: {
    label: 'Leave policy',
    items: [
      { id: 'types', label: 'Leave types' },
      { id: 'holidays', label: 'Holidays' },
      { id: 'flow', label: 'Approval flow' },
    ],
    value: 'types',
    onChange: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Onglets soulignés (10:986) et onglets de tiroir avec compteur (26:1277). `role="tablist"`, flèches gauche / droite, Début et Fin. Avec `idPrefix`, associer chaque panneau via `TabPanel`.',
      },
    },
  },
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.pageWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: { docs: { description: { story: 'Leave policy (10:986) : « Leave types » actif, largeur 1136.' } } },
}

export const InsetWithCount: Story = {
  args: {
    label: 'Notifications',
    variant: 'inset',
    items: [
      { id: 'all', label: 'All' },
      { id: 'unread', label: 'Unread', count: 2 },
    ],
    value: 'all',
  },
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.drawerWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: { docs: { description: { story: 'Tiroir de notifications (26:1277) : retrait 24, écart 20, compteur `Chip` brand.' } } },
}

export const Focus: Story = {
  decorators: Default.decorators,
  play: ({ canvasElement }) => canvasElement.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')?.focus(),
  parameters: { docs: { description: { story: 'Anneau de focus global sur l’onglet actif (Q8).' } } },
}
