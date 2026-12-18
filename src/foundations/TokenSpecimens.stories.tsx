import type { Meta, StoryObj } from '@storybook/react-vite'
import { TokenSpecimens } from './TokenSpecimens.tsx'

const meta = {
  title: 'Fondations/Spécimens Figma',
  component: TokenSpecimens,
  parameters: {
    docs: {
      description: {
        component:
          'Nœuds de la maquette reproduits avec les tokens complémentaires (UIT-19) : typographie hors Style guide, rayons 2 et 6, alias de couleur. Sert à la comparaison visuelle avec le .fig.',
      },
    },
  },
} satisfies Meta<typeof TokenSpecimens>

export default meta

type Story = StoryObj<typeof meta>

export const Specimens: Story = {}
