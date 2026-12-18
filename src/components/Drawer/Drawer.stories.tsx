import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { Button } from '../Button/Button.tsx'
import { TextLink } from '../TextLink/TextLink.tsx'
import { Drawer, type DrawerProps } from './Drawer.tsx'
import styles from '../stories.module.css'

// Tiroir piloté par un bouton : montre la fermeture (×, Échap, voile) et le retour du focus.
function DrawerWithOpener(props: DrawerProps) {
  const [open, setOpen] = useState(props.open)
  return (
    <div className={styles.canvas}>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer
        {...props}
        open={open}
        onClose={() => {
          setOpen(false)
          props.onClose()
        }}
      />
    </div>
  )
}

const meta = {
  title: 'Organismes/Drawer',
  component: Drawer,
  render: (args) => <DrawerWithOpener {...args} />,
  globals: { viewport: { value: 'desktop' } },
  args: {
    open: true,
    title: 'Notifications',
    onClose: fn(),
    children: <p className={styles.drawerText}>Drawer content.</p>,
  },
  parameters: {
    docs: {
      description: {
        component:
          'Tiroir modal (26:1271) : 440 px à droite, pleine hauteur, bordure gauche, sur le voile `--color-scrim` (26:1270). En-tête 18 · 600 et fermeture × (IconButton ghost), padding 20/24 ; pied optionnel centré, padding 20. Fermeture par ×, Échap ou clic sur le voile ; focus piégé, puis rendu à l’élément d’origine (Q9).',
      },
      story: { inline: false, height: '900px' },
    },
  },
} satisfies Meta<typeof Drawer>

export default meta

type Story = StoryObj<typeof meta>

export const Open: Story = {
  parameters: { docs: { description: { story: 'Tiroir ouvert, sans pied.' } } },
}

export const WithFooter: Story = {
  args: { footer: <TextLink onClick={fn()}>Mark all as read</TextLink> },
  parameters: { docs: { description: { story: 'Pied centré sous le contenu (26:1341).' } } },
}

export const Closed: Story = {
  args: { open: false },
  parameters: { docs: { description: { story: 'Fermé : seul le bouton d’ouverture est rendu.' } } },
}
