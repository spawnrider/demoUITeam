import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { TextLink } from './TextLink.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/TextLink',
  component: TextLink,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { children: 'View all' },
  argTypes: { weight: { control: 'inline-radio', options: ['medium', 'semibold'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Lien texte des en-têtes de carte (24:860, 24:882, 24:902 ; semibold 6:179) : `<a>` avec `href`, `<button>` sinon.',
      },
    },
  },
} satisfies Meta<typeof TextLink>

export default meta

type Story = StoryObj<typeof meta>

export const Link: Story = { args: { href: '#leave-balance' } }
export const Action: Story = { args: { children: 'Team calendar', onClick: fn() } }

// « View all » de la carte Pending requests (6:179) : 13 · 600.
export const Semibold: Story = { args: { href: '#pending-requests', weight: 'semibold' } }
