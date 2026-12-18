import { useId, useState, type ChangeEvent, type DragEvent, type ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import { matchesAccept } from './matchesAccept.ts'
import styles from './FileDropzone.module.css'

export interface FileDropzoneProps {
  /** Titre (13 · 500) : « Attach a file (optional) » 5:139. */
  label: ReactNode
  /** Aide (12 · 400) sous le titre ; jamais affichée en version compacte (17:623). */
  hint?: ReactNode
  /** Types acceptés, au format de l'attribut `accept` (ex. `application/pdf,image/*`). */
  accept?: string
  /** Taille maximale d'un fichier, en octets. */
  maxSize?: number
  multiple?: boolean
  /** Fichiers retenus (choisis ou déposés), après filtrage par `accept` et `maxSize`. */
  onFiles?: (files: File[]) => void
  /** Fichiers écartés par `accept` ou `maxSize`. */
  onReject?: (files: File[]) => void
  /** Version compacte (mobile 17:623) : padding 12/14, titre seul. */
  compact?: boolean
  disabled?: boolean
  name?: string
  className?: string
}

/**
 * Zone de dépôt de pièce jointe 5:138 : pointillés border/strong, trombone, titre et aide.
 * Un clic ou la touche Entrée ouvre le sélecteur natif ; un glisser-déposer est aussi accepté.
 * Aucun envoi : le parent reçoit les fichiers (Q5). Le nom du fichier retenu remplace l'aide
 * (état non dessiné) et est annoncé aux lecteurs d'écran.
 */
export function FileDropzone({
  label,
  hint,
  accept,
  maxSize,
  multiple,
  onFiles,
  onReject,
  compact = false,
  disabled,
  name,
  className,
}: FileDropzoneProps) {
  const id = useId()
  const [selected, setSelected] = useState<string[]>([])

  function handle(list: FileList | null) {
    const files = Array.from(list ?? [])
    if (files.length === 0) return
    const fits = (file: File) => matchesAccept(file, accept) && (maxSize === undefined || file.size <= maxSize)
    const accepted = (multiple ? files : files.slice(0, 1)).filter(fits)
    const rejected = files.filter((file) => !accepted.includes(file))
    if (accepted.length > 0) {
      setSelected(accepted.map((file) => file.name))
      onFiles?.(accepted)
    }
    if (rejected.length > 0) onReject?.(rejected)
  }

  function onDragOver(event: DragEvent<HTMLLabelElement>) {
    if (disabled) return
    event.preventDefault()
  }

  function onDrop(event: DragEvent<HTMLLabelElement>) {
    if (disabled) return
    event.preventDefault()
    handle(event.dataTransfer.files)
  }

  const detail = selected.length > 0 ? selected.join(', ') : hint
  const classes = [styles.zone, compact && styles.compact, className].filter(Boolean).join(' ')

  return (
    <label className={classes} data-compact={compact || undefined} onDragOver={onDragOver} onDrop={onDrop}>
      <input
        type="file"
        className={styles.input}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        name={name}
        aria-labelledby={`${id}-label`}
        aria-describedby={!compact && detail ? `${id}-detail` : undefined}
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          handle(event.target.files)
          event.target.value = ''
        }}
      />
      <Icon name="paperclip" size={18} className={styles.icon} />
      <span className={styles.text}>
        <span id={`${id}-label`} className={styles.label}>
          {label}
        </span>
        {!compact && detail && (
          <span id={`${id}-detail`} className={styles.hint} aria-live="polite">
            {detail}
          </span>
        )}
      </span>
    </label>
  )
}
