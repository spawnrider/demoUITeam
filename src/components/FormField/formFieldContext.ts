import { createContext, useContext, useId } from 'react'

/** Liens d'accessibilité fournis par `FormField` au contrôle qu'il enveloppe. */
export interface FormFieldControlProps {
  id: string
  'aria-describedby'?: string
  'aria-invalid'?: true
}

export const FormFieldContext = createContext<FormFieldControlProps | null>(null)

/**
 * Props d'accessibilité du contrôle : celles du `FormField` parent, complétées ou remplacées par
 * celles passées directement au contrôle. Hors `FormField`, l'id est généré s'il est absent.
 */
export function useFormFieldControl(own: {
  id?: string
  'aria-describedby'?: string
  invalid?: boolean
}) {
  const field = useContext(FormFieldContext)
  const generatedId = useId()
  const describedBy = [field?.['aria-describedby'], own['aria-describedby']].filter(Boolean).join(' ')
  const invalid = own.invalid ?? field?.['aria-invalid'] === true
  return {
    id: own.id ?? field?.id ?? generatedId,
    'aria-describedby': describedBy || undefined,
    'aria-invalid': invalid || undefined,
    invalid,
  }
}
