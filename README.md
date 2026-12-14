# Cadence — app de démo

Intégration React de la maquette Figma « Leave Management Module – Concept » (dashboard employé).

Stack : Vite + React + TypeScript, styles en **CSS Modules** (`*.module.css`), tokens en variables CSS globales, police Inter auto-hébergée (`@fontsource/inter`). Données mockées, pas de backend.

## Commandes

```sh
npm install
npm run dev        # app de démo sur http://localhost:5173
npm run build      # typecheck + build de production
npm run lint       # oxlint
npm run typecheck  # tsc -b
npm test           # Vitest + Testing Library (jsdom)
```

## Design tokens

`src/styles/tokens.css` contient tous les tokens, chacun avec sa correspondance Figma en commentaire :

| Famille | Préfixe | Source Figma |
|---|---|---|
| Couleurs (28) | `--color-*` | variables de la collection `Colors` (`1:3`), mode Light |
| Typographie | `--font-*` (raccourci `font`), `--font-weight-*`, `--letter-spacing-overline` | Style guide › Type scale (`23:781`) |
| Espacements | `--space-*` (`--space-1` = 4px … `--space-8` = 32px) | Style guide › Spacing and radius (`23:885`) |
| Rayons | `--radius-sm` / `-md` / `-full` | Style guide (`23:905`) |
| Ombre | `--shadow-overlay` | Style guide › Elevation |

Les tokens marqués **PROVISOIRE (Q11)** reprennent des valeurs de la maquette absentes du Style guide (espacements 2/6/10/14/20, rayons 4/10, deux styles de texte) ; ils restent à arbitrer.

Usage dans un module CSS :

```css
.card {
  padding: var(--space-5);
  font: var(--font-body);
  color: var(--color-text-primary);
  background: var(--color-bg-surface);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
}
```

La page d'accueil (`src/foundations/`) affiche tous les tokens.
