import { shapeSpecimens, textSpecimens } from './specimens.ts'
import styles from './TokenSpecimens.module.css'

const cssVar = (token: string) => `var(${token})`

export function TokenSpecimens() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Spécimens des tokens complémentaires</h1>

      <ul className={styles.list} aria-label="Typographie">
        {textSpecimens.map(({ node, font, color, background, text, width }) => (
          <li key={node} className={styles.row}>
            <p
              data-node={node}
              className={styles.sample}
              style={{ font: cssVar(font), color: cssVar(color), backgroundColor: cssVar(background), width }}
            >
              {text}
            </p>
            <code className={styles.token}>{font}</code>
            <span className={styles.meta}>{node}</span>
          </li>
        ))}
      </ul>

      <ul className={styles.list} aria-label="Rayons et couleurs">
        {shapeSpecimens.map(({ node, radius, color, width, height, fill }) => (
          <li key={node} className={styles.row}>
            <span
              data-node={node}
              className={styles.shape}
              style={{ borderRadius: cssVar(radius), backgroundColor: cssVar(color), width, height }}
            >
              {fill && (
                <span
                  className={styles.shapeFill}
                  style={{ borderRadius: cssVar(radius), backgroundColor: cssVar(fill.color), width: fill.width }}
                />
              )}
            </span>
            <code className={styles.token}>
              {radius} · {color}
            </code>
            <span className={styles.meta}>{node}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}
