import { useId, useState, type FormEvent } from 'react'
import { Button } from '../Button/Button.tsx'
import { Checkbox } from '../Checkbox/Checkbox.tsx'
import { Divider } from '../Divider/Divider.tsx'
import { FormField } from '../FormField/FormField.tsx'
import { TextInput } from '../TextInput/TextInput.tsx'
import { TextLink } from '../TextLink/TextLink.tsx'
import styles from './SignInForm.module.css'

const NOT_DESIGNED = 'Non maquetté'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export interface SignInCredentials {
  /** E-mail saisi, sans espaces de début et de fin. */
  email: string
  password: string
  /** Case « Keep me signed in » (24:720). */
  remember: boolean
}

export interface SignInFormProps {
  /** Appelé à l'envoi quand l'e-mail et le mot de passe sont valides (validation minimale). */
  onSubmit: (credentials: SignInCredentials) => void
  /** « Continue with company SSO » (24:731) : inerte et titré « Non maquetté » sans gestionnaire (Q8). */
  onSso?: () => void
  /** « Forgot password? » (24:725) : inerte et titré « Non maquetté » sans gestionnaire (Q8). */
  onForgotPassword?: () => void
  defaultEmail?: string
  defaultPassword?: string
  defaultRemember?: boolean
  className?: string
}

type Errors = { email?: string; password?: string }

/** Validation minimale : e-mail renseigné et bien formé, mot de passe renseigné (messages non dessinés). */
function validate(email: string, password: string): Errors {
  const errors: Errors = {}
  if (!email) errors.email = 'Enter your work email.'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email address.'
  if (!password) errors.password = 'Enter your password.'
  return errors
}

/**
 * Formulaire de connexion 24:698 : largeur 400, écart 20 — titres, e-mail, mot de passe,
 * « Keep me signed in » + « Forgot password? », Sign in, séparateur « or », SSO et mention.
 */
export function SignInForm({
  onSubmit,
  onSso,
  onForgotPassword,
  defaultEmail = '',
  defaultPassword = '',
  defaultRemember = false,
  className,
}: SignInFormProps) {
  const titleId = useId()
  const [email, setEmail] = useState(defaultEmail)
  const [password, setPassword] = useState(defaultPassword)
  const [remember, setRemember] = useState(defaultRemember)
  const [errors, setErrors] = useState<Errors>({})

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = email.trim()
    const nextErrors = validate(trimmed, password)
    setErrors(nextErrors)
    const firstInvalid = nextErrors.email ? 'email' : nextErrors.password ? 'password' : null
    if (firstInvalid) {
      // Le focus va au premier champ en erreur, dont le message est lu via `aria-describedby`.
      const field = event.currentTarget.elements.namedItem(firstInvalid)
      if (field instanceof HTMLInputElement) field.focus()
      return
    }
    onSubmit({ email: trimmed, password, remember })
  }

  return (
    <form
      className={className ? `${styles.form} ${className}` : styles.form}
      aria-labelledby={titleId}
      noValidate
      onSubmit={submit}
    >
      <div className={styles.titles}>
        <h1 id={titleId} className={styles.title}>
          Welcome back
        </h1>
        <p className={styles.subtitle}>Sign in with your work email to continue.</p>
      </div>
      <FormField label="Work email" error={errors.email}>
        <TextInput
          type="email"
          name="email"
          iconStart="mail"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setErrors((current) => ({ ...current, email: undefined }))
          }}
        />
      </FormField>
      <FormField label="Password" error={errors.password}>
        <TextInput
          type="password"
          name="password"
          iconStart="lock"
          autoComplete="current-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            setErrors((current) => ({ ...current, password: undefined }))
          }}
        />
      </FormField>
      <div className={styles.options}>
        <Checkbox
          name="remember"
          label="Keep me signed in"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
        />
        <span className={styles.forgot} title={onForgotPassword ? undefined : NOT_DESIGNED}>
          <TextLink onClick={onForgotPassword}>Forgot password?</TextLink>
        </span>
      </div>
      <Button type="submit" fullWidth>
        Sign in
      </Button>
      <Divider label="or" />
      <Button variant="secondary" fullWidth onClick={onSso} title={onSso ? undefined : NOT_DESIGNED}>
        Continue with company SSO
      </Button>
      <p className={styles.footnote}>New to Cadence? Ask your HR admin for an invite.</p>
    </form>
  )
}
