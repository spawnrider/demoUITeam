import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from './Skeleton.tsx'
import styles from '../stories.module.css'
import local from './Skeleton.stories.module.css'

const meta = {
  title: 'Atomes/Skeleton',
  component: Skeleton,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  args: { width: 110, height: 14, radius: 'xs' },
  argTypes: {
    radius: { control: 'inline-radio', options: ['xs', 'full'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Bloc de chargement (9:357) : fond progress/track, rayon 4, décoratif. Aucune animation : elle n’est pas dessinée (Q8).',
      },
    },
  },
} satisfies Meta<typeof Skeleton>

export default meta

type Story = StoryObj<typeof meta>

// Libellé de la carte de solde 9:357 (110 × 14).
export const Default: Story = {}

// Pastille de statut de la ligne 9:381 (70 × 22).
export const Pill: Story = { args: { width: 70, height: 22 } }

// Rayon plein, pour un avatar (non dessiné en squelette, proposé).
export const Round: Story = { args: { width: 36, height: 36, radius: 'full' } }

// Carte de solde en chargement 9:356 : la barre s'étire sur la largeur.
export const BalanceCard: Story = {
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className={local.balance}>
      <Skeleton width={110} height={14} />
      <Skeleton width={70} height={32} />
      <Skeleton width="100%" height={8} />
      <Skeleton width={130} height={10} />
    </div>
  ),
}

// Ligne de tableau en chargement 9:381.
export const TableRow: Story = {
  render: () => (
    <div className={local.row}>
      <Skeleton width={110} height={12} />
      <Skeleton width={120} height={12} />
      <Skeleton width={30} height={12} />
      <Skeleton width={90} height={12} />
      <Skeleton width={70} height={22} />
    </div>
  ),
}
