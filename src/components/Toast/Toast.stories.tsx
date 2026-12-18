import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button } from '../Button/Button.tsx'
import { Toast } from './Toast.tsx'
import { ToastRegion } from './ToastRegion.tsx'
import { useToasts } from './useToasts.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/Toast',
  component: Toast,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.toastSlot}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    title: 'Leave request submitted',
    description: 'Sent to Rahul Mehta for approval',
    onClose: fn(),
    duration: null,
  },
  parameters: {
    docs: {
      description: {
        component:
          'Toast / Success (M8, 9:698 et 10:1322) : padding 16, écart 12, rayon 12, contour `border/default`, ombre `--shadow-overlay`. Seul le ton succès est dessiné. Fermeture par le bouton × ou après 5 s (Q7) ; le délai est suspendu au survol et au focus. Les stories isolées désactivent la fermeture automatique (`duration: null`).',
      },
    },
  },
} satisfies Meta<typeof Toast>

export default meta

type Story = StoryObj<typeof meta>

export const Submitted: Story = {
  parameters: { docs: { description: { story: 'Demande envoyée (9:698, écran 9:541).' } } },
}

export const Approved: Story = {
  args: { title: 'Request approved', description: 'Priya Nair was notified about her 28–29 Dec leave' },
  parameters: { docs: { description: { story: 'Demande approuvée (10:1322, écran 10:1103).' } } },
}

export const CloseFocus: Story = {
  play: ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus()
  },
  parameters: { docs: { description: { story: 'Focus clavier sur le bouton de fermeture (anneau global, Q5).' } } },
}

// Démonstration de la zone : chaque clic ajoute un toast en bas à droite, fermé après 5 s.
function RegionDemo() {
  const { toasts, show, dismiss } = useToasts()
  return (
    <div className={styles.toastScreen}>
      <Button
        onClick={() => show({ title: 'Leave request submitted', description: 'Sent to Rahul Mehta for approval' })}
      >
        Submit request
      </Button>
      <ToastRegion toasts={toasts} onDismiss={dismiss} />
    </div>
  )
}

export const Region: Story = {
  decorators: [(Story) => <Story />],
  render: () => <RegionDemo />,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story:
          '`ToastRegion` + `useToasts` : zone `aria-live="polite"` fixe en bas à droite, à 32 px des bords (Q7) ; fermeture automatique après 5 s.',
      },
    },
  },
}
