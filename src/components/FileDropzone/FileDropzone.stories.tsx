import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { FileDropzone } from './FileDropzone.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/FileDropzone',
  component: FileDropzone,
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <div className={styles.formWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    label: 'Attach a file (optional)',
    hint: 'PDF or image up to 5 MB. Required for sick leave longer than 2 days.',
    accept: 'application/pdf,image/*',
    maxSize: 5 * 1024 * 1024,
    onFiles: fn(),
    onReject: fn(),
  },
  argTypes: { compact: { control: 'boolean' }, disabled: { control: 'boolean' } },
  parameters: {
    docs: {
      description: {
        component:
          'Zone de dépôt 5:138 : clic, Entrée ou glisser-déposer. Aucun envoi (Q5) : le nom du fichier retenu remplace l’aide. Version compacte 17:623 (mobile) : titre seul.',
      },
    },
  },
} satisfies Meta<typeof FileDropzone>

export default meta

type Story = StoryObj<typeof meta>

// Attachment 5:138.
export const Default: Story = {}

// Attachment mobile 17:623.
export const Compact: Story = {
  decorators: [
    (Story) => (
      <div className={styles.mobileContent}>
        <Story />
      </div>
    ),
  ],
  args: { compact: true },
}

export const Disabled: Story = { args: { disabled: true } }

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('input')?.focus({ focusVisible: true } as FocusOptions)
  },
  parameters: { docs: { description: { story: 'Anneau de focus global reporté sur la zone (Q5).' } } },
}
