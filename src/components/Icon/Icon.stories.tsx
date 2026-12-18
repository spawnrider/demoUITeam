import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { Icon, type IconSize } from './Icon.tsx'
import { iconNames } from './glyphs.tsx'
import styles from './Icon.stories.module.css'

type Tone = 'secondary' | 'primary' | 'danger' | 'brand' | 'inverse'

// L'icône hérite de la couleur de son parent : chaque story reproduit le contexte de la maquette
// (navigation inactive, bouton secondaire, alerte d'erreur, élément actif ou action rapide, bouton primaire).
const withTone: Decorator = (Story, { parameters }) => (
  <div className={styles.canvas}>
    <span className={styles.tone} data-tone={(parameters.tone as Tone | undefined) ?? 'secondary'}>
      <Story />
    </span>
  </div>
)

const meta = {
  title: 'Atomes/Icon',
  component: Icon,
  decorators: [withTone],
  args: { name: 'grid', size: 20 },
  argTypes: {
    name: { control: 'select', options: iconNames },
    size: { control: 'select', options: [12, 14, 16, 18, 20, 22, 24] satisfies IconSize[] },
    title: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Icônes au trait (27 glyphes) exportées du .fig. Couleur héritée (`currentColor`), décoratives par défaut (`aria-hidden`) ; `title` les rend porteuses de sens (`role="img"`).',
      },
    },
  },
} satisfies Meta<typeof Icon>

export default meta

type Story = StoryObj<typeof meta>

// Glyphes, à la taille et dans le contexte de couleur de la maquette.
export const Grid: Story = { args: { name: 'grid' }, parameters: { tone: 'brand' } }
export const Calendar: Story = { args: { name: 'calendar' } }
// icon/cal 5:115 : champ de date (UIT-23).
export const CalendarBlank: Story = { args: { name: 'calendar-blank' } }
export const Clock: Story = { args: { name: 'clock' } }
export const Wallet: Story = { args: { name: 'wallet' } }
export const File: Story = { args: { name: 'file' } }
export const Help: Story = { args: { name: 'help' } }
export const ChevronDown: Story = { args: { name: 'chevron-down', size: 16 } }
export const Search: Story = { args: { name: 'search', size: 16 } }
export const Bell: Story = { args: { name: 'bell' } }
export const Plus: Story = { args: { name: 'plus', size: 16 }, parameters: { tone: 'inverse' } }
export const Download: Story = { args: { name: 'download', size: 18 }, parameters: { tone: 'brand' } }
export const User: Story = { args: { name: 'user', size: 18 }, parameters: { tone: 'brand' } }

export const Users: Story = { args: { name: 'users' } }
export const Chart: Story = { args: { name: 'chart' } }
export const Sliders: Story = { args: { name: 'sliders' } }
export const CalendarCheck: Story = { args: { name: 'calendar-check' }, parameters: { tone: 'brand' } }
export const Check: Story = { args: { name: 'check', size: 14 }, parameters: { tone: 'inverse' } }
export const X: Story = { args: { name: 'x', size: 14 }, parameters: { tone: 'primary' } }
export const Info: Story = { args: { name: 'info', size: 16 }, parameters: { tone: 'brand' } }
export const Warning: Story = { args: { name: 'warning', size: 16 }, parameters: { tone: 'danger' } }
export const Paperclip: Story = { args: { name: 'paperclip', size: 18 } }
export const Mail: Story = { args: { name: 'mail', size: 18 } }
export const Lock: Story = { args: { name: 'lock', size: 18 } }
export const Eye: Story = { args: { name: 'eye', size: 18 } }
export const ChevronLeft: Story = { args: { name: 'chevron-left', size: 16 }, parameters: { tone: 'primary' } }
export const ChevronRight: Story = { args: { name: 'chevron-right', size: 16 }, parameters: { tone: 'primary' } }
export const CalendarEmpty: Story = { args: { name: 'calendar-empty', size: 24 }, parameters: { tone: 'brand' } }

// Variantes 18 px des actions rapides (24:822, 24:815).
export const ClockQuickAction: Story = { args: { name: 'clock', size: 18 }, parameters: { tone: 'brand' } }
export const PlusQuickAction: Story = { args: { name: 'plus', size: 18 }, parameters: { tone: 'brand' } }

// Tailles.
export const Size12: Story = { args: { name: 'check', size: 12 } }
export const Size14: Story = { args: { size: 14 } }
export const Size16: Story = { args: { size: 16 } }
export const Size18: Story = { args: { size: 18 } }
export const Size20: Story = { args: { size: 20 } }

// État porteur de sens : nom accessible au lieu de aria-hidden.
export const WithTitle: Story = { args: { name: 'bell', title: 'Notifications' } }

// Vue d'ensemble : chaque glyphe aux cinq tailles.
export const Catalogue: Story = {
  render: () => (
    <table className={styles.catalogue}>
      <thead>
        <tr>
          <th scope="col">name</th>
          <th scope="col">12</th>
          <th scope="col">14</th>
          <th scope="col">16</th>
          <th scope="col">18</th>
          <th scope="col">20</th>
        </tr>
      </thead>
      <tbody>
        {iconNames.map((name) => (
          <tr key={name}>
            <th scope="row">
              <code>{name}</code>
            </th>
            {([12, 14, 16, 18, 20] as const).map((size) => (
              <td key={size}>
                <Icon name={name} size={size} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
}
