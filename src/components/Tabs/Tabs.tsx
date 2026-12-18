import { useRef, type KeyboardEvent } from 'react'
import { Chip } from '../Chip/Chip.tsx'
import { tabId, tabPanelId } from './tabIds.ts'
import styles from './Tabs.module.css'

export interface TabItem {
  id: string
  label: string
  /** Compteur affiché dans une pastille après le libellé (« Unread 2 », 26:1277). */
  count?: number
}

export type TabsVariant = 'default' | 'inset'

export interface TabsProps {
  items: TabItem[]
  /** `id` de l'onglet sélectionné. */
  value: string
  onChange: (id: string) => void
  /** Nom accessible de la liste d'onglets. */
  label: string
  /**
   * default : onglets de page (10:986), écart 24 · inset : onglets de tiroir (26:1277), écart 20 et
   * retrait 24 aligné sur le padding du panneau.
   */
  variant?: TabsVariant
  /**
   * Préfixe des identifiants. Fourni, il relie chaque onglet à son panneau (`aria-controls`) :
   * rendre les panneaux avec `TabPanel` et le même préfixe.
   */
  idPrefix?: string
  className?: string
}

/**
 * Onglets soulignés (10:986, 26:1277) : actif 14 · 600 brand-600 et trait de 2 px, inactif 14 · 500
 * text-secondary, bordure basse. Clavier : flèches gauche / droite, Début, Fin (activation automatique).
 */
export function Tabs({ items, value, onChange, label, variant = 'default', idPrefix, className }: TabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (index: number) => {
    const item = items[(index + items.length) % items.length]
    if (!item) return
    onChange(item.id)
    refs.current[items.indexOf(item)]?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const target = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: items.length - 1 }[event.key]
    if (target === undefined) return
    event.preventDefault()
    select(target)
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className={className ? `${styles.tabs} ${className}` : styles.tabs}
      data-variant={variant}
    >
      {items.map((item, index) => {
        const selected = item.id === value
        return (
          <button
            key={item.id}
            ref={(element) => {
              refs.current[index] = element
            }}
            type="button"
            role="tab"
            id={idPrefix ? tabId(idPrefix, item.id) : undefined}
            aria-controls={idPrefix ? tabPanelId(idPrefix, item.id) : undefined}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className={styles.tab}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <span className={styles.label}>
              {item.label}
              {item.count !== undefined && (
                <>
                  {/* Espace lue entre libellé et compteur (« Unread 2 »), sans effet dans la ligne flex. */}{' '}
                  <Chip tone="brand" weight="medium">
                    {item.count}
                  </Chip>
                </>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
