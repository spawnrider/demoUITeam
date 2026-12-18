import { useState, type ButtonHTMLAttributes } from 'react'
import styles from './Switch.module.css'

export interface SwitchProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children' | 'aria-label' | 'role'> {
  /** Nom accessible (obligatoire) : l'interrupteur n'a pas de libellé visible (10:1016). */
  label: string
  /** État contrôlé. */
  checked?: boolean
  /** État initial non contrôlé ; off par défaut (Q8). */
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
}

/** Interrupteur « Toggle on » 10:1016 (36 × 20, pastille 16). L'état off n'est pas dessiné (Q8). */
export function Switch({
  label,
  checked,
  defaultChecked = false,
  onChange,
  onClick,
  className,
  ...rest
}: SwitchProps) {
  const [internal, setInternal] = useState(defaultChecked)
  const isOn = checked ?? internal

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      className={className ? `${styles.switch} ${className}` : styles.switch}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if (checked === undefined) setInternal(!isOn)
        onChange?.(!isOn)
      }}
      {...rest}
    >
      <span className={styles.thumb} />
    </button>
  )
}
