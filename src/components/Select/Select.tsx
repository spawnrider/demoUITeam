import type { SelectHTMLAttributes } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import { useFormFieldControl } from '../FormField/formFieldContext.ts'
import styles from './Select.module.css'

export type SelectSize = 'sm' | 'md' | 'lg' | 'field'

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'children'> {
  options: SelectOption[]
  /**
   * field : contrôle de formulaire pleine largeur (5:107, 14 · 400, chevron 16).
   * sm (4:97), md (6:407), lg (25:806) : filtres à la taille du contenu (13 · 500, chevron 14).
   */
  size?: SelectSize
  /** Contour d'erreur (9:501) ; repris d'un `FormField` en erreur. */
  invalid?: boolean
}

/**
 * Liste déroulante native habillée (Q8 : pas de menu personnalisé). Les filtres n'ont pas de
 * libellé visible : passer `aria-label`. Dans un `FormField`, le libellé est relié automatiquement.
 */
export function Select({ options, size = 'field', invalid, id, className, ...rest }: SelectProps) {
  const a11y = useFormFieldControl({ id, 'aria-describedby': rest['aria-describedby'], invalid })
  const classes = [styles.root, styles[size], className].filter(Boolean).join(' ')

  return (
    <span className={classes} data-size={size}>
      <select
        {...rest}
        id={a11y.id}
        aria-describedby={a11y['aria-describedby']}
        aria-invalid={a11y['aria-invalid']}
        className={styles.select}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Icon name="chevron-down" size={size === 'field' ? 16 : 14} className={styles.chevron} />
    </span>
  )
}
