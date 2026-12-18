import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { SignInForm } from './SignInForm.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/SignInForm',
  component: SignInForm,
  args: { onSubmit: fn() },
  decorators: [
    (Story) => (
      <div className={styles.surface}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Formulaire de connexion 24:698 (largeur 400, écart 20). Validation minimale à l’envoi : e-mail ' +
          'renseigné et bien formé, mot de passe renseigné ; le focus va au premier champ en erreur. ' +
          '« Forgot password? » et le bouton SSO sont inertes (titre « Non maquetté ») sans gestionnaire.',
      },
    },
  },
} satisfies Meta<typeof SignInForm>

export default meta

type Story = StoryObj<typeof meta>

/** Valeurs de la maquette 24:698. */
export const Prefilled: Story = {
  args: { defaultEmail: 'priya.nair@orbitlabs.in', defaultPassword: 'calm-place', defaultRemember: true },
}

/** Formulaire vide. */
export const Empty: Story = {}
