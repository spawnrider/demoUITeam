import type { Meta, StoryObj } from '@storybook/react-vite'
import { KeyValueRow } from './KeyValueRow.tsx'
import styles from '../stories.module.css'

const widths = {
  default: styles.summaryContent,
  strong: styles.summaryContent,
  danger: styles.summaryContent,
  primary: styles.earningsContent,
  inverse: styles.netPayContent,
}

const meta = {
  title: 'Molécules/KeyValueRow',
  component: KeyValueRow,
  decorators: [
    // Largeur et fond du contexte de chaque ton : résumé 5:152 (310), bulletin 25:1082 (341),
    // carte inverse 25:1112 (292, fond brand/600).
    (Story, { args }) => (
      <div className={args.tone === 'inverse' ? styles.brandPanel : styles.surface}>
        <dl className={widths[args.tone ?? 'default']}>
          <Story />
        </dl>
      </div>
    ),
  ],
  args: { label: 'Leave type', value: 'Casual leave' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['default', 'strong', 'danger', 'inverse', 'primary'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Ligne clé-valeur (`<dt>` / `<dd>` dans un `<dl>`) : résumé de demande 5:154, emphase 5:164, négatif 9:538, bulletin 25:1084, carte inverse 25:1116.',
      },
    },
  },
} satisfies Meta<typeof KeyValueRow>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: '« Leave type / Casual leave » (5:154).' } } },
}

export const Strong: Story = {
  args: { label: 'Balance after', value: '6 days', tone: 'strong' },
  parameters: { docs: { description: { story: 'Solde après la demande (5:164) : valeur 14 · 600 brand/600.' } } },
}

export const Danger: Story = {
  args: { label: 'Balance after', value: '−1 day', tone: 'danger' },
  parameters: { docs: { description: { story: 'Solde négatif (9:538) : valeur 14 · 600 status/rejected-fg.' } } },
}

export const Primary: Story = {
  args: { label: 'Basic salary', value: '₹39,000', tone: 'primary' },
  parameters: { docs: { description: { story: 'Ligne de bulletin (25:1084) : libellé et valeur primaires, interligne 20.' } } },
}

export const Inverse: Story = {
  args: { label: 'Year to date earned', value: '₹8,58,000', tone: 'inverse' },
  parameters: { docs: { description: { story: 'Carte inverse « Net pay » (25:1116) : 13 brand/50 / 13 · 500 blanc.' } } },
}
