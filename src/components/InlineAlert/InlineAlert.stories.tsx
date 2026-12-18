import type { Meta, StoryObj } from '@storybook/react-vite'
import { InlineAlert } from './InlineAlert.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/InlineAlert',
  component: InlineAlert,
  decorators: [
    (Story, { parameters }) => (
      <div className={styles.surface}>
        <div className={styles[(parameters.width as keyof typeof styles) ?? 'alertForm']}>
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Message en ligne (M7) : padding 10/12, écart 8, rayon 8. Tons info, success, warning, danger ; `title` optionnel (9:509) ; `icon={false}` pour une note (25:987). `role="alert"` pour danger, `role="status"` sinon.',
      },
    },
  },
} satisfies Meta<typeof InlineAlert>

export default meta

type Story = StoryObj<typeof meta>

export const Info: Story = {
  args: { tone: 'info', size: 'md', children: '2 working days. Weekends and company holidays are excluded.' },
  parameters: { width: 'alertForm', docs: { description: { story: 'Jours calculés (5:129) : texte 13, 702 px.' } } },
}

export const Success: Story = {
  args: { tone: 'success', children: 'No teammates are on leave on these dates.' },
  parameters: { width: 'alertSummary', docs: { description: { story: 'Note de chevauchement (5:180) : coche 14, 310 px.' } } },
}

export const Warning: Story = {
  args: { tone: 'warning', children: '1 teammate (Kavya Menon) is also on leave on 29 Dec.' },
  parameters: { width: 'alertPanel', docs: { description: { story: 'Avertissement de chevauchement (6:572), 350 px.' } } },
}

export const DangerWithTitle: Story = {
  args: {
    tone: 'danger',
    title: 'Not enough Casual leave',
    children: 'You requested 9 days, but only 8 days are left. Shorten the dates or choose another leave type.',
  },
  parameters: { width: 'alertForm', docs: { description: { story: 'Erreur de solde (9:509) : titre 13 · 600 et `role="alert"`.' } } },
}

export const NoteWithoutIcon: Story = {
  args: { tone: 'info', icon: false, children: 'You are on track. Your average this month is 8h 55m.' },
  parameters: { width: 'alertCard', docs: { description: { story: 'Note sans icône (25:987), 298 px.' } } },
}
