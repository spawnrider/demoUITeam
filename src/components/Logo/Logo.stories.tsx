import type { Meta, StoryObj } from '@storybook/react-vite'
import { Logo } from './Logo.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/Logo',
  component: Logo,
  args: { variant: 'default' },
  argTypes: { variant: { control: 'inline-radio', options: ['default', 'inverse'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Logo Cadence, extrait de la Sidebar : variante default (sidebar 0:686) et inverse (panneau de marque de la connexion 24:689). Repère décoratif (`aria-hidden`), logotype lisible.',
      },
    },
  },
} satisfies Meta<typeof Logo>

export default meta

type Story = StoryObj<typeof meta>

// Dans la largeur de contenu de la sidebar (22:700).
export const Default: Story = {
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
}

// Sur le panneau de marque brand/600 (24:685).
export const Inverse: Story = {
  args: { variant: 'inverse' },
  decorators: [
    (Story) => (
      <div className={styles.brandPanel}>
        <Story />
      </div>
    ),
  ],
}
