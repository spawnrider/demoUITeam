import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent, within } from 'storybook/test'
import { MyLeave } from './MyLeave.tsx'
import { leaveSubmittedToast, myLeave, myLeaveEmpty } from '../../mocks/myLeave.ts'

const meta = {
  title: 'Écrans/MyLeave',
  component: MyLeave,
  globals: { viewport: { value: 'desktop' } },
  args: {
    data: myLeave,
    onApplyForLeave: fn(),
    onSearch: fn(),
    onOpenNotifications: fn(),
    onUserClick: fn(),
    onDismissToast: fn(),
  },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran Employee / My Leave (4:2), 1440 × 900, données mockées (`src/mocks/myLeave.ts`). ' +
          'Le filtre « All statuses » filtre le tableau côté client (Q8). États : vide (9:174), ' +
          'chargement (9:295, montré seulement dans Storybook, Q8) et toast de succès (9:541, Q7).',
      },
    },
  },
} satisfies Meta<typeof MyLeave>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 4:2 : 4 soldes, 5 demandes, 3 événements à venir. */
export const Default: Story = {}

/** État vide 9:174 : soldes pleins, EmptyState à la place du tableau, sans filtre de statut. */
export const Empty: Story = {
  args: { data: myLeaveEmpty },
}

/** Chargement 9:295 : squelettes des soldes, du filtre, de 5 lignes et de 2 événements. */
export const Loading: Story = {
  args: { loading: true },
}

/**
 * Toast de succès 9:541, affiché au retour du formulaire de demande (E3). Fermeture par × ;
 * la fermeture automatique (5 s, Q7) est coupée ici pour garder le toast à l'écran.
 */
export const SubmittedToast: Story = {
  args: { toastDuration: null },
  render: function Render(args) {
    const [toasts, setToasts] = useState([leaveSubmittedToast])
    return (
      <MyLeave
        {...args}
        toasts={toasts}
        onDismissToast={(id) => {
          args.onDismissToast?.(id)
          setToasts((current) => current.filter((toast) => toast.id !== id))
        }}
      />
    )
  },
}

/**
 * Notifications ouvertes depuis la cloche (26:1112) : tiroir sur l'écran, 6 notifications dont 2 non
 * lues. Fermeture par ×, voile ou Échap ; « Mark all as read » retire les fonds, les points et le
 * point de la cloche (Q9).
 */
export const NotificationsOpen: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Notifications, unread' }))
  },
}
