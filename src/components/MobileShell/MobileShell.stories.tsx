import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { MobileShell } from './MobileShell.tsx'
import { ActionBar } from '../ActionBar/ActionBar.tsx'
import { ApplicationCard } from '../ApplicationCard/ApplicationCard.tsx'
import { Button } from '../Button/Button.tsx'
import { MobileAppBar } from '../MobileAppBar/MobileAppBar.tsx'
import { MobileTabBar } from '../MobileTabBar/MobileTabBar.tsx'
import { employeeMobileNavItems } from '../MobileTabBar/employeeMobileNav.ts'
import styles from '../stories.module.css'

// Contenu d'exemple : les cartes de demande de 17:532 à 17:553. Le contenu complet des écrans relève de UIT-42.
const applications = [
  { id: '1', leaveType: 'Casual leave', dateLabel: '18–19 Dec 2026', durationLabel: '2 days', status: 'pending' },
  { id: '2', leaveType: 'Sick leave', dateLabel: '02 Dec 2026', durationLabel: '1 day', status: 'approved' },
  { id: '3', leaveType: 'Earned leave', dateLabel: '24–31 Oct 2026', durationLabel: '6 days', status: 'approved' },
  { id: '4', leaveType: 'Casual leave', dateLabel: '12 Sep 2026', durationLabel: '1 day', status: 'rejected' },
] as const

const meta = {
  title: 'Organismes/MobileShell',
  component: MobileShell,
  decorators: [
    (Story) => (
      <div className={styles.mobileFrame}>
        <Story />
      </div>
    ),
  ],
  args: {
    appBar: <MobileAppBar title="My leave" user={{ name: 'Priya Nair', initials: 'PN' }} hasUnread />,
    bottomBar: <MobileTabBar items={employeeMobileNavItems} active="leave" />,
    children: (
      <ul className={`${styles.stack} ${styles.plainList}`}>
        {applications.map(({ id, ...application }) => (
          <ApplicationCard key={id} {...application} />
        ))}
      </ul>
    ),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Gabarit des écrans mobiles 390 × 844 (17:484, 17:583) : barre du haut, contenu défilant (padding 16, écart 16) et barre du bas, `MobileTabBar` ou `ActionBar`. Pose l’interligne automatique d’Inter (`data-leading="auto"`).',
      },
    },
  },
} satisfies Meta<typeof MobileShell>

export default meta

type Story = StoryObj<typeof meta>

export const TabBar: Story = {}

export const ActionBarBottom: Story = {
  name: 'Action bar',
  args: {
    appBar: <MobileAppBar title="Apply for leave" onBack={fn()} />,
    bottomBar: (
      <ActionBar>
        <Button size="lg" fullWidth type="submit">
          Submit request
        </Button>
      </ActionBar>
    ),
    children: <div className={styles.placeholder}>Formulaire de demande (UIT-42)</div>,
  },
}
