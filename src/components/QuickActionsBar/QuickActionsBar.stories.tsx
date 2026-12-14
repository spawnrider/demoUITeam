import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { QuickActionsBar } from './QuickActionsBar.tsx'
import { quickActions as actions } from '../../mocks/dashboard.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/QuickActionsBar',
  component: QuickActionsBar,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.pageWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { actions },
  parameters: {
    docs: {
      description: {
        component:
          'Rangée d’actions rapides (24:812) : colonnes égales (4 × 272 à 1136 px), écart 16, hauteur naturelle des actions (Q1). ' +
          'Chaque action est un `<a>` avec `href` ou un `<button>` avec `onClick` (cibles hors périmètre, Q10).',
      },
    },
  },
} satisfies Meta<typeof QuickActionsBar>

export default meta

type Story = StoryObj<typeof meta>

/** Les 4 actions du dashboard (24:812). */
export const Default: Story = {}

/** Actions sur la page (`<button>`) plutôt que des liens. */
export const Buttons: Story = {
  args: { actions: actions.map(({ href: _href, ...action }) => ({ ...action, onClick: fn() })) },
}

/** Anneau de focus global (brand-600) sur la deuxième action, proposé faute de maquette (Q5). */
export const Focus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelectorAll('a')[1]?.focus(),
}
