import type { Meta, StoryObj } from '@storybook/react-vite'
import { FoundationsPage } from './FoundationsPage.tsx'

// Modèle pour les stories suivantes : `title` = niveau/Composant, une story par
// variante ou état, props exposées via `args`/`argTypes`.
const meta = {
  title: 'Fondations/Tokens',
  component: FoundationsPage,
  parameters: {
    docs: {
      description: {
        component:
          'Tokens du design system (src/styles/tokens.css) : couleurs, échelle typographique, espacements, rayons et ombre.',
      },
    },
  },
} satisfies Meta<typeof FoundationsPage>

export default meta

type Story = StoryObj<typeof meta>

export const Tokens: Story = {}
