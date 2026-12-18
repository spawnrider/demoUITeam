import { useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import { useFormFieldControl } from '../FormField/formFieldContext.ts'
import styles from './TextInput.module.css'

export type TextInputType = 'text' | 'email' | 'password' | 'tel' | 'url'

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  type?: TextInputType
  /** Icône de tête, décorative (`mail` 24:705, `lock` 24:712). */
  iconStart?: IconName
  /**
   * Action de fin. Par défaut, un champ `password` affiche le bouton « eye » (24:716) qui montre ou
   * masque le mot de passe ; passer `null` pour le retirer.
   */
  endAction?: ReactNode
  /** Nom accessible du bouton d'affichage du mot de passe. */
  revealLabel?: string
  /** Contour d'erreur (9:501) ; repris d'un `FormField` en erreur. */
  invalid?: boolean
}

/** Champ texte 24:704 (icône de tête) et 24:711 (icône de tête et action de fin). */
export function TextInput({
  type = 'text',
  iconStart,
  endAction,
  revealLabel = 'Show password',
  invalid,
  id,
  className,
  ...rest
}: TextInputProps) {
  const a11y = useFormFieldControl({ id, 'aria-describedby': rest['aria-describedby'], invalid })
  const [revealed, setRevealed] = useState(false)
  const isPassword = type === 'password'

  const action =
    endAction !== undefined ? (
      endAction
    ) : isPassword ? (
      <button
        type="button"
        className={styles.reveal}
        aria-label={revealLabel}
        aria-pressed={revealed}
        aria-controls={a11y.id}
        onClick={() => setRevealed((value) => !value)}
      >
        <Icon name="eye" size={18} />
      </button>
    ) : null

  return (
    <div className={className ? `${styles.control} ${className}` : styles.control} data-invalid={a11y.invalid || undefined}>
      {iconStart && <Icon name={iconStart} size={18} className={styles.icon} />}
      <input
        {...rest}
        id={a11y.id}
        aria-describedby={a11y['aria-describedby']}
        aria-invalid={a11y['aria-invalid']}
        type={isPassword && revealed ? 'text' : type}
        className={styles.input}
      />
      {action}
    </div>
  )
}
