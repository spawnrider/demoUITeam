import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AppShell } from './AppShell.tsx'
import { Sidebar } from '../Sidebar/Sidebar.tsx'
import { employeeFooterItems, employeeNavItems } from '../Sidebar/employeeNav.ts'
import { TopBar } from '../TopBar/TopBar.tsx'
import styles from '../stories.module.css'

// Rangées du contenu du dashboard (24:803) : nom et hauteur, le vrai contenu relève de l'écran (UIT-13).
const dashboardRows = [
  { name: 'Page header (24:804)', height: 56 },
  { name: 'Quick actions (24:812)', height: 68 },
  { name: 'Row 1 (24:843)', height: 266 },
  { name: 'Row 2 (24:898)', height: 245 },
]

const rows = (list: typeof dashboardRows) =>
  list.map((row, index) => (
    <div key={index} className={styles.placeholder} style={{ height: row.height }}>
      {row.name}
    </div>
  ))

const meta = {
  title: 'Organismes/AppShell',
  component: AppShell,
  globals: { viewport: { value: 'desktop' } },
  args: {
    sidebar: (
      <Sidebar
        items={employeeNavItems}
        footerItems={employeeFooterItems}
        active="dashboard"
        user={{ name: 'Priya Nair', role: 'Product designer', initials: 'PN' }}
        onUserClick={fn()}
      />
    ),
    topbar: <TopBar role="Employee" user={{ name: 'Priya Nair', initials: 'PN' }} hasUnread onSearch={fn()} />,
    children: rows(dashboardRows),
  },
  argTypes: {
    sidebar: { control: false },
    topbar: { control: false },
    children: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Gabarit des écrans desktop (Employee / Dashboard 24:735) : `sidebar` dans `<aside>`, `topbar` rendue telle quelle (`TopBar` fournit le `<header>`), `children` dans `<main>` (padding 32, écart 24). ' +
          'Le contenu défile, sidebar et top bar restent en place. Comportement sous 1440 px non spécifié (Q8).',
      },
    },
  },
} satisfies Meta<typeof AppShell>

export default meta

type Story = StoryObj<typeof meta>

export const Dashboard: Story = {
  parameters: { docs: { description: { story: 'Sidebar Active=Dashboard et top bar du dashboard ; rangées du contenu en emplacements factices.' } } },
}

export const LongContent: Story = {
  args: { children: rows([...dashboardRows, ...dashboardRows]) },
  parameters: { docs: { description: { story: 'Contenu plus haut que la fenêtre : seul `<main>` défile.' } } },
}
