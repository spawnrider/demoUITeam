import { useId, type ReactNode } from 'react'
import { FormFieldContext } from './formFieldContext.ts'
import styles from './FormField.module.css'

export interface FormFieldProps {
  /** Libellé visible (13 · 500, « Leave type » 5:106), relié au contrôle. */
  label: ReactNode
  /** Contrôle : `Select`, `TextInput`, `DateInput` ou `Textarea`, qui lisent l'id et les descriptions. */
  children: ReactNode
  /** Identifiant du contrôle ; généré s'il est absent. */
  htmlFor?: string
  /** Texte d'aide sous le contrôle (non dessiné : Caption 12, text/secondary). */
  hint?: ReactNode
  /** Message d'erreur : passe le contrôle en `invalid` (contour 9:501) et s'affiche sous lui. */
  error?: ReactNode
  className?: string
}

/** Champ de formulaire 5:105 : libellé au-dessus du contrôle, écart 6, aide et erreur en option. */
export function FormField({ label, children, htmlFor, hint, error, className }: FormFieldProps) {
  const generatedId = useId()
  const id = htmlFor ?? generatedId
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined

  return (
    <div className={className ? `${styles.field} ${className}` : styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <FormFieldContext.Provider
        value={{ id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : undefined }}
      >
        {children}
      </FormFieldContext.Provider>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  )
}
