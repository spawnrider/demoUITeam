import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent, within } from 'storybook/test'
import { SignIn } from './SignIn.tsx'
import { signIn, signInEmpty } from '../../mocks/signIn.ts'

const meta = {
  title: 'Écrans/SignIn',
  component: SignIn,
  globals: { viewport: { value: 'desktop' } },
  args: { data: signIn, onSignIn: fn() },
  argTypes: { data: { control: 'object' } },
  parameters: {
    docs: {
      description: {
        component:
          'Écran Auth / Sign in (24:684), 1440 × 900, données mockées (`src/mocks/signIn.ts`). ' +
          'Validation minimale (e-mail renseigné et bien formé, mot de passe renseigné) ; *Sign in* transmet ' +
          'le rôle déduit de l’e-mail : RH s’il contient « anita », employé sinon (Q3). ' +
          '« Forgot password? » et « Continue with company SSO » sont inertes tant qu’aucun gestionnaire ' +
          'n’est fourni (titre « Non maquetté », Q8). Sous 1024 px, seul le formulaire reste affiché (Q4).',
      },
    },
  },
} satisfies Meta<typeof SignIn>

export default meta

type Story = StoryObj<typeof meta>

/** Maquette 24:684 : formulaire prérempli, « Keep me signed in » coché. */
export const Default: Story = {}

/** Non dessiné : envoi du formulaire vide, messages d'erreur sous les champs (validation minimale). */
export const ValidationErrors: Story = {
  args: { data: signInEmpty },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Sign in' }))
  },
}
