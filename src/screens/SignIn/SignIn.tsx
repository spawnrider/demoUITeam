import { AuthLayout } from '../../components/AuthLayout/AuthLayout.tsx'
import { SignInForm, type SignInCredentials } from '../../components/SignInForm/SignInForm.tsx'
import { roleForEmail, type SignInRole } from './roleForEmail.ts'

/** Données de l'écran, mockées tant qu'il n'y a pas de backend. */
export interface SignInData {
  /** Textes du panneau de marque (24:694, 24:695, 24:696). */
  brand: { title: string; lead: string; footnote: string }
  /** Valeurs préremplies du formulaire (24:704, 24:711, 24:721). */
  defaults: { email: string; password: string; remember: boolean }
}

export interface SignInResult extends SignInCredentials {
  /** Espace ouvert après la connexion (Q3). */
  role: SignInRole
}

export interface SignInProps {
  data: SignInData
  /** Connexion simulée : reçoit le rôle déduit de l'e-mail (Q3). */
  onSignIn: (result: SignInResult) => void
  onSso?: () => void
  onForgotPassword?: () => void
}

/** Écran Auth / Sign in 24:684 (1440 × 900) : AuthLayout (O12) et SignInForm (O13). */
export function SignIn({ data, onSignIn, onSso, onForgotPassword }: SignInProps) {
  return (
    <AuthLayout title={data.brand.title} lead={data.brand.lead} footnote={data.brand.footnote}>
      <SignInForm
        defaultEmail={data.defaults.email}
        defaultPassword={data.defaults.password}
        defaultRemember={data.defaults.remember}
        onSubmit={(credentials) => onSignIn({ ...credentials, role: roleForEmail(credentials.email) })}
        onSso={onSso}
        onForgotPassword={onForgotPassword}
      />
    </AuthLayout>
  )
}
