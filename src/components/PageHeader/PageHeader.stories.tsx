import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { PageHeader } from './PageHeader.tsx'
import { Breadcrumb } from '../Breadcrumb/Breadcrumb.tsx'
import { Button } from '../Button/Button.tsx'
import { Icon } from '../Icon/Icon.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/PageHeader',
  component: PageHeader,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.pageWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    title: 'Good morning, Priya',
    subtitle: 'Monday, 14 December · Product design',
  },
  argTypes: { actions: { control: false }, breadcrumb: { control: false } },
  parameters: {
    docs: {
      description: {
        component: 'En-tête de page (24:804, 5:96, 25:815, 10:397) : fil d\'Ariane optionnel, titre `<h1>`, sous-titre optionnel, une ou plusieurs actions (ou une légende) à droite. Largeur 1136 px.',
      },
    },
  },
} satisfies Meta<typeof PageHeader>

export default meta

type Story = StoryObj<typeof meta>

export const WithAction: Story = {
  args: {
    actions: (
      <Button iconStart="plus" onClick={fn()}>
        Apply for leave
      </Button>
    ),
  },
}

export const TitleOnly: Story = { args: { subtitle: undefined } }

export const WithBreadcrumb: Story = {
  args: {
    title: 'Apply for leave',
    subtitle: undefined,
    breadcrumb: <Breadcrumb items={[{ label: 'My leave', href: '#/leave' }, { label: 'Apply for leave' }]} />,
  },
  parameters: { docs: { description: { story: 'Apply for leave (5:96) : fil d\'Ariane au-dessus du titre, sans sous-titre.' } } },
}

const legend = [
  { label: 'Casual', bg: 'var(--color-type-casual-bg)', fg: 'var(--color-type-casual-fg)' },
  { label: 'Sick', bg: 'var(--color-type-sick-bg)', fg: 'var(--color-type-sick-fg)' },
  { label: 'Earned', bg: 'var(--color-type-earned-bg)', fg: 'var(--color-type-earned-fg)' },
  { label: 'Holiday', bg: 'var(--color-type-holiday-bg)', fg: 'var(--color-type-holiday-fg)' },
]

export const MultipleActions: Story = {
  args: {
    title: 'Attendance',
    subtitle: '10 working days so far this month',
    actions: (
      <>
        <span className={styles.fakeFilter}>
          December 2026
          <Icon name="chevron-down" size={14} />
        </span>
        <Button variant="secondary" iconStart="clock" onClick={fn()}>
          Regularise
        </Button>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Attendance (25:815) : deux actions alignées en haut, écart 12. Le filtre de mois est un contenu factice de la story (hors périmètre).',
      },
    },
  },
}

export const WithLegend: Story = {
  args: {
    title: 'Team calendar',
    subtitle: 'See who is out and spot overlaps before you approve',
    actions: (
      <div className={styles.fakeLegend}>
        {legend.map((item) => (
          <span key={item.label}>
            <i style={{ background: item.bg, borderColor: item.fg }} />
            {item.label}
          </span>
        ))}
        Dashed = pending
      </div>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'Team calendar (10:397) : légende à droite. Les pastilles sont un contenu factice de la story (atome Dot, UIT-22).',
      },
    },
  },
}
