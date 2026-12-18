import { aliasTokens, colorTokens, radiusTokens, spaceTokens, typeTokens } from './foundations.ts'
import styles from './FoundationsPage.module.css'

const cssVar = (token: string) => `var(${token})`

function ProvisionalTag({ show }: { show?: boolean }) {
  return show ? <span className={styles.provisional}>provisoire</span> : null
}

export function FoundationsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.mark} aria-hidden="true">
          C
        </span>
        <div>
          <h1 className={styles.title}>Cadence — Fondations</h1>
          <p className={styles.subtitle}>
            Tokens du design system (couleurs, alias, typographie, espacements, rayons, ombre).
          </p>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="colors">
        <h2 id="colors" className={styles.sectionTitle}>
          Couleurs
        </h2>
        <ul className={styles.swatches}>
          {colorTokens.map(({ token, figma }) => (
            <li key={token} className={styles.swatch}>
              <span className={styles.chip} style={{ backgroundColor: cssVar(token) }} />
              <code className={styles.token}>{token}</code>
              <span className={styles.meta}>{figma}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="aliases">
        <h2 id="aliases" className={styles.sectionTitle}>
          Alias sémantiques
        </h2>
        <ul className={styles.swatches}>
          {aliasTokens.map(({ token, figma }) => (
            <li key={token} className={styles.swatch}>
              <span className={styles.chip} style={{ backgroundColor: cssVar(token) }} />
              <code className={styles.token}>{token}</code>
              <span className={styles.meta}>{figma}</span>
            </li>
          ))}
          <li className={styles.swatch}>
            <span className={`${styles.chip} ${styles.disabledChip}`} />
            <code className={styles.token}>--opacity-disabled</code>
            <span className={styles.meta}>0.45 · bouton désactivé</span>
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="typography">
        <h2 id="typography" className={styles.sectionTitle}>
          Typographie
        </h2>
        <ul className={styles.typeScale}>
          {typeTokens.map(({ token, label, spec, uppercase, provisional }) => (
            <li key={token} className={styles.typeRow}>
              <span
                className={uppercase ? styles.overlineSample : undefined}
                style={{ font: cssVar(token) }}
              >
                {label}
              </span>
              <code className={styles.token}>{token}</code>
              <span className={styles.meta}>
                {spec} <ProvisionalTag show={provisional} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="spacing">
        <h2 id="spacing" className={styles.sectionTitle}>
          Espacements
        </h2>
        <ul className={styles.scaleList}>
          {spaceTokens.map(({ token, figma, provisional }) => (
            <li key={token} className={styles.scaleRow}>
              <span className={styles.spaceBar} style={{ width: cssVar(token) }} />
              <code className={styles.token}>{token}</code>
              <span className={styles.meta}>
                {figma} px <ProvisionalTag show={provisional} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="radius">
        <h2 id="radius" className={styles.sectionTitle}>
          Rayons et ombre
        </h2>
        <ul className={styles.shapes}>
          {radiusTokens.map(({ token, figma, provisional }) => (
            <li key={token} className={styles.shape}>
              <span
                className={styles.radiusBox}
                style={{ borderRadius: cssVar(token) }}
              />
              <code className={styles.token}>{token}</code>
              <span className={styles.meta}>
                {figma} <ProvisionalTag show={provisional} />
              </span>
            </li>
          ))}
          <li className={styles.shape}>
            <span className={`${styles.radiusBox} ${styles.shadowBox}`} />
            <code className={styles.token}>--shadow-overlay</code>
            <span className={styles.meta}>Toasts and menus only</span>
          </li>
        </ul>
      </section>
    </main>
  )
}
