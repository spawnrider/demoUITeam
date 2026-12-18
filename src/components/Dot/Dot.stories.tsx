import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dot } from './Dot.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Atomes/Dot',
  component: Dot,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { tone: 'approved', size: 8 },
  argTypes: {
    tone: {
      control: 'select',
      options: ['brand', 'accent', 'approved', 'pending', 'rejected', 'cancelled', 'casual', 'sick', 'earned', 'holiday'],
    },
    size: { control: 'inline-radio', options: [6, 8, 10] },
    outlined: { control: 'boolean' },
    label: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Point coloré : statistiques 25:819 (8 px), légende du calendrier 10:383 (10 px, fond clair + contour), notification non lue 26:1296 (8 px). Décoratif par défaut ; `label` lui donne un nom accessible.',
      },
    },
  },
} satisfies Meta<typeof Dot>

export default meta

type Story = StoryObj<typeof meta>

// Statistiques 25:819 : Present, Late arrivals, On leave, Average hours.
export const StatPresent: Story = {}
export const StatLate: Story = { args: { tone: 'pending' } }
export const StatOnLeave: Story = { args: { tone: 'accent' } }
export const StatAverage: Story = { args: { tone: 'brand' } }

// Légende du calendrier 10:383 : 10 px, fond type/*-bg + contour type/*-fg.
export const LegendCasual: Story = { args: { tone: 'casual', size: 10, outlined: true } }
export const LegendSick: Story = { args: { tone: 'sick', size: 10, outlined: true } }
export const LegendEarned: Story = { args: { tone: 'earned', size: 10, outlined: true } }
export const LegendHoliday: Story = { args: { tone: 'holiday', size: 10, outlined: true } }

// Notification non lue 26:1296, avec un nom accessible.
export const Unread: Story = { args: { tone: 'brand', label: 'Unread' } }

// Taille 6 des pastilles de statut (0:52).
export const Small: Story = { args: { tone: 'pending', size: 6 } }

// Vue d'ensemble des tons et des tailles.
export const Overview: Story = {
  render: () => (
    <div className={styles.stack}>
      {([6, 8, 10] as const).map((size) => (
        <div key={size} className={styles.row}>
          {(['brand', 'accent', 'approved', 'pending', 'rejected', 'cancelled'] as const).map((tone) => (
            <Dot key={tone} tone={tone} size={size} />
          ))}
          {(['casual', 'sick', 'earned', 'holiday'] as const).map((tone) => (
            <Dot key={tone} tone={tone} size={size} outlined />
          ))}
        </div>
      ))}
    </div>
  ),
}
