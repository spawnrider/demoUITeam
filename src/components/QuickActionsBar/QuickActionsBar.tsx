import { QuickAction, type QuickActionProps } from '../QuickAction/QuickAction.tsx'
import styles from './QuickActionsBar.module.css'

export interface QuickActionItem extends Omit<QuickActionProps, 'className'> {
  /** Clé stable de l'action dans la liste. */
  id: string
}

export interface QuickActionsBarProps {
  /** Actions affichées en colonnes égales (4 sur le dashboard : 24:813, 24:820, 24:828, 24:835). */
  actions: QuickActionItem[]
  /** Nom accessible de la liste ; la maquette ne montre pas de titre visible. */
  label?: string
  className?: string
}

/** Rangée d'actions rapides (24:812) : colonnes égales, écart 16. */
export function QuickActionsBar({ actions, label = 'Quick actions', className }: QuickActionsBarProps) {
  return (
    <ul className={className ? `${styles.bar} ${className}` : styles.bar} aria-label={label}>
      {actions.map(({ id, ...action }) => (
        <li key={id} className={styles.item}>
          <QuickAction {...action} />
        </li>
      ))}
    </ul>
  )
}
