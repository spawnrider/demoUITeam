/* Données mockées de l'écran Auth / Sign in (24:684), sans backend. */
import type { SignInData } from '../screens/SignIn/SignIn.tsx'

/** Maquette 24:684 : formulaire prérempli avec le compte de Priya, case « Keep me signed in » cochée. */
export const signIn: SignInData = {
  brand: {
    title: 'Leave, attendance and payroll in one calm place.',
    lead: 'Apply for time off, track your hours and download payslips. Managers approve in seconds.',
    footnote: '© 2026 Cadence',
  },
  // Mot de passe fictif de 10 caractères, comme les 10 puces de 24:714.
  defaults: { email: 'priya.nair@orbitlabs.in', password: 'calm-place', remember: true },
}

/** Formulaire vide : point de départ de la validation minimale. */
export const signInEmpty: SignInData = {
  ...signIn,
  defaults: { email: '', password: '', remember: false },
}

/** Compte RH (Q3) : un e-mail contenant « anita » ouvre l'overview RH. */
export const hrSignInEmail = 'anita.rao@orbitlabs.in'
