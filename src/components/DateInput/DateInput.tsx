import type { InputHTMLAttributes } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import { useFormFieldControl } from '../FormField/formFieldContext.ts'
import styles from './DateInput.module.css'

export interface DateInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Date ISO `AAAA-MM-JJ` (valeur du champ natif). */
  value?: string
  defaultValue?: string
  /** Contour d'erreur 9:501 ; repris d'un `FormField` en erreur. */
  invalid?: boolean
}

/**
 * Champ de date 5:114 : `input type="date"` natif habillé (Q8). Le format affiché et le
 * sélecteur suivent le navigateur ; l'icône calendrier recouvre le déclencheur natif.
 */
export function DateInput({ invalid, id, className, ...rest }: DateInputProps) {
  const a11y = useFormFieldControl({ id, 'aria-describedby': rest['aria-describedby'], invalid })

  return (
    <span className={className ? `${styles.root} ${className}` : styles.root}>
      <input
        {...rest}
        type="date"
        id={a11y.id}
        aria-describedby={a11y['aria-describedby']}
        aria-invalid={a11y['aria-invalid']}
        className={styles.input}
      />
      <Icon name="calendar-blank" size={16} className={styles.icon} />
    </span>
  )
}
