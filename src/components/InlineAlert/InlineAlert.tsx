import type { HTMLAttributes, ReactNode } from 'react'
import { Icon, type IconSize } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/glyphs.tsx'
import styles from './InlineAlert.module.css'

export type InlineAlertTone = 'info' | 'success' | 'warning' | 'danger'
export type InlineAlertSize = 'sm' | 'md'

export interface InlineAlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * info : brand/50 (5:129, note 25:987) · success : approved-bg (5:180)
   * · warning : pending-bg (6:572) · danger : rejected-bg (9:509).
   */
  tone?: InlineAlertTone
  /** Titre en 13 · 600 au-dessus du texte (9:509). */
  title?: ReactNode
  /** Icône de tête ; par défaut celle du ton. `false` : pas d'icône (note 25:987). */
  icon?: IconName | false
  /** sm : texte 12 (5:180, 6:572, 9:509, 25:987) · md : texte 13 (5:129). */
  size?: InlineAlertSize
  children: ReactNode
}

const toneIcons: Record<InlineAlertTone, { name: IconName; size: IconSize }> = {
  info: { name: 'info', size: 16 },
  success: { name: 'check', size: 14 },
  warning: { name: 'warning', size: 16 },
  danger: { name: 'warning', size: 16 },
}

/**
 * Message contextuel en ligne. `role="alert"` pour le ton danger (annoncé immédiatement),
 * `role="status"` sinon ; `role` reste surchargeable.
 */
export function InlineAlert({
  tone = 'info',
  title,
  icon,
  size = 'sm',
  className,
  children,
  ...rest
}: InlineAlertProps) {
  const toneIcon = toneIcons[tone]
  const iconName = icon === false ? null : (icon ?? toneIcon.name)
  const classes = [styles.alert, styles[tone], styles[size], className].filter(Boolean).join(' ')

  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={classes}
      data-tone={tone}
      {...rest}
    >
      {iconName && (
        <span className={styles.icon}>
          <Icon name={iconName} size={icon ? 16 : toneIcon.size} />
        </span>
      )}
      <div className={styles.text}>
        {title && <p className={styles.title}>{title}</p>}
        <p className={styles.body}>{children}</p>
      </div>
    </div>
  )
}
