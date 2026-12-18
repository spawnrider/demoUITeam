import type { TextareaHTMLAttributes } from 'react'
import { useFormFieldControl } from '../FormField/formFieldContext.ts'
import styles from './Textarea.module.css'

export type TextareaSize = 'md' | 'sm'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** md : 88 px (« Reason » 5:136) · sm : 72 px (commentaire de revue 6:579). */
  size?: TextareaSize
  /** Contour d'erreur (9:501, Q6) ; repris d'un `FormField` en erreur. */
  invalid?: boolean
}

/** Zone de texte 5:136 / 6:579, hauteur fixe (pas de poignée de redimensionnement dans la maquette). */
export function Textarea({ size = 'md', invalid, id, className, ...rest }: TextareaProps) {
  const a11y = useFormFieldControl({ id, 'aria-describedby': rest['aria-describedby'], invalid })
  const classes = [styles.textarea, styles[size], className].filter(Boolean).join(' ')

  return (
    <textarea
      {...rest}
      id={a11y.id}
      aria-describedby={a11y['aria-describedby']}
      aria-invalid={a11y['aria-invalid']}
      className={classes}
      data-size={size}
    />
  )
}
