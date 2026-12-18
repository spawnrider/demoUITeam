# Cadence — app de démo

Intégration React de la maquette Figma « Leave Management Module – Concept » : écrans Employé, RH, Sign in et mobile.

Stack : Vite + React + TypeScript, styles en **CSS Modules** (`*.module.css`), tokens en variables CSS globales, police Inter auto-hébergée (`@fontsource/inter`). Données mockées, pas de backend.

## Installation et lancement

Prérequis : Node.js 20.19+ (ou 22.12+) et npm.

```sh
git clone https://github.com/spawnrider/demoUITeam.git && cd demoUITeam
npm install
npm run dev          # app de démo : http://localhost:5173
npm run storybook    # catalogue des composants : http://localhost:6006
```

## App de démo

`npm run dev` ouvre les 19 frames de la maquette, plus le dashboard employé, avec les données mockées de `src/mocks/`, sans backend : écrans **Employé**, écrans **RH**, *Sign in* et les deux écrans **mobiles**.

### Responsive (Q4)

- **Écrans desktop** (1440 × 900) : largeur minimale 1280 px, défilement horizontal en dessous. Entre 1280 et 1439 px, la grille est fluide et la sidebar reste fixe.
- **My Leave et Apply for leave** : sous 768 px, la coque mobile (`MobileShell`) remplace AppShell (frames `17:484` et `17:583`, 390 × 844). `?view=mobile` force la coque mobile sur un écran large ; `?view=desktop` force la mise en page desktop.
- **Sign in** : 2 colonnes au-dessus de 1024 px, panneau du formulaire seul en dessous, sans largeur minimale.

### Routes

Routes hash, sans routeur (Q3), définies dans `src/routes.ts` :

| Adresse | Écran | Frame |
|---|---|---|
| `#/sign-in` | Sign in | `24:684` |
| `/` ou `#/dashboard` | Dashboard employé | `24:735` |
| `#/leave` | My Leave (coque mobile sous 768 px) | `4:2` · `17:484` |
| `#/leave?state=empty` · `loading` · `toast` | My Leave : état vide, chargement, toast de succès | `9:174` · `9:295` · `9:541` |
| `#/leave?state=notifications` | My Leave avec le tiroir des notifications ouvert | `26:1112` |
| `#/leave/apply` | Apply for leave (coque mobile sous 768 px) | `5:44` · `17:583` |
| `#/leave/apply?state=error` | Apply for leave : solde insuffisant | `9:424` |
| `#/attendance` | Attendance | `25:736` |
| `#/payslips` | Payslips | `25:989` |
| `#/hr/leave` | Leave overview (RH) | `6:76` |
| `#/hr/leave?state=toast` | Leave overview : toast « Request approved » | `10:1103` |
| `#/hr/leave/requests` | All leave requests et panneau de revue ; `?request=<id>` ouvre une demande | `6:338` |
| `#/hr/calendar` | Team calendar | `10:320` |
| `#/hr/leave/balances` | Leave balances | `10:545` |
| `#/hr/leave/policy` | Leave policy settings | `10:915` |
| `#/hr/employees` | Employees | `26:832` |
| `#/documents`, `#/help`, `#/profile` | page « Écran non maquetté », espace Employé (Q1) | — |
| `#/hr/dashboard`, `#/hr/attendance`, `#/hr/payroll`, `#/hr/reports`, `#/hr/settings`, `#/hr/help` | page « Écran non maquetté », espace RH (Q1) | — |
| `#/fondations` | page des tokens (`src/foundations/`) | — |

Les adresses `?view=mobile` et `?view=desktop` s'ajoutent à `#/leave` et `#/leave/apply` (et à leurs états).

### Navigation

- **Sidebar Employé** : Dashboard, My Leave, Attendance, Payslips, Documents et Help and support mènent à leur route. L'entrée de l'écran courant est active (Apply for leave active *My Leave*).
- **Sidebar RH** : *Leave* mène à Leave overview (Q2) ; les 5 écrans de la section l'activent tous. *Employees* mène à Employees. Dashboard, Attendance, Payroll, Reports, Settings et Help and support mènent à la page « Écran non maquetté » (Q1).
- **Barre d'onglets mobile** : *Home* → dashboard desktop, *Leave* → My Leave, *Attendance* → Attendance (desktop), *Profile* → page non maquettée (Q1).
- **Liens entre écrans** (Q2) :
  - « Apply for leave » (dashboard, My Leave, état vide, mobile) → Apply for leave ; breadcrumb « My leave », « Cancel » et retour mobile → My Leave ;
  - « View all » des cartes *Leave balance* et *My requests* du dashboard → My Leave ; « View all » de My Leave mobile → liste complète de My Leave en mise en page desktop ;
  - « Team calendar » du dashboard → Team calendar ;
  - Leave overview : « View all » → All leave requests, « Leave policy » → Leave policy settings, « Reject » → la demande ouverte dans le panneau de revue de All leave requests, où le commentaire est obligatoire (Q6).
  - *Leave balances* n'a pas de point d'entrée dans la maquette : on l'ouvre depuis la barre de démo.
- **Sign in** (Q3) : « Sign in » mène au dashboard employé ; avec un e-mail contenant « anita » (`anita.rao@orbitlabs.in`), à Leave overview.
- **Envoi d'une demande** (Q5) : « Submit request » revient sur My Leave, ajoute la demande en *Pending* en tête de *My applications* et affiche le toast « Leave request submitted » (fermeture automatique après 5 s, Q7).
- **Notifications** : la cloche de la TopBar ouvre le tiroir sur tous les écrans desktop (Q2), avec les notifications de Priya côté Employé et celles d'Anita côté RH (`src/mocks/notifications.ts`). L'état lu / non lu repart des données mockées à chaque changement d'écran.
- **Approbations** : l'approbation et le refus agissent sur l'écran courant ; ils ne sont pas conservés d'un écran à l'autre.
- Les autres boutons sans écran (*Regularise*, *Download all*, *Export*, *Add employee*…) restent inertes, titrés « Non maquetté » (Q8).

### Barre de démo

Au clavier, le premier arrêt de tabulation affiche la barre de démo :

- la bascule **Employé / RH** : chaque lien ouvre l'écran d'accueil de l'espace (dashboard employé, Leave overview), l'espace courant est marqué ;
- les liens « Catalogue des composants (Storybook) » et « Fondations (tokens) » ;
- les 19 frames, plus le dashboard, en trois listes (Employé, RH, Mobile et Auth) avec leur nœud Figma.

Elle reste masquée hors focus pour ne pas modifier les écrans de la maquette. Sur `/#/fondations`, les liens sont toujours visibles.

L'adresse du catalogue vaut `http://localhost:6006` par défaut. Pour la changer (Storybook publié, par exemple), définissez `VITE_STORYBOOK_URL` dans `.env.local`.

## Commandes

```sh
npm install
npm run dev        # app de démo sur http://localhost:5173
npm run build      # typecheck + build de production
npm run lint       # oxlint
npm run typecheck  # tsc -b
npm test           # Vitest + Testing Library (jsdom)
npm run storybook        # catalogue des composants sur http://localhost:6006
npm run build-storybook  # build statique dans storybook-static/
```

## Storybook

Le catalogue contient **117 stories** : `Fondations/Tokens`, les 7 atomes (A1–A7), les 12 molécules (M1–M12, `Card` et `CardHeader` dans la même story), les 9 organismes (O1–O9) et l'écran `Écrans/EmployeeDashboard`. Chaque composant a une story par variante et par état décrits dans la découpe.

Storybook (`@storybook/react-vite`) réutilise `vite.config.ts`. `.storybook/preview.ts` charge les mêmes styles globaux que l'app (police Inter, `reset.css`, `tokens.css`) : une story a le même rendu que dans l'app.

- **Addons** : a11y (onglet « Accessibility » sous chaque story) ; viewport avec l'option « Desktop 1440 × 900 (maquette) ».
- **Arborescence** (ordre de la barre latérale) : `Fondations/`, `Atomes/`, `Molécules/`, `Organismes/`, `Écrans/`.
- **Modèle** : `src/foundations/Tokens.stories.tsx` (`Fondations/Tokens`).

### Convention des stories

- Une story par composant : `<Composant>.stories.tsx`, à côté de `<Composant>.tsx`.
- `title` = niveau + nom du composant, par exemple `Atomes/StatusBadge` ou `Écrans/EmployeeDashboard`.
- Une story exportée par variante et par état listés dans la découpe (`DECOMPOSITION.md` de UIT-2), par exemple `Pending`, `Approved`, `Hover`, `Disabled`.
- Les props sont exposées via `args` (valeurs par défaut dans `meta.args`, surchargées par story) et `argTypes` (`control: 'select'` pour les unions, `action` pour les callbacks).
- Données mockées uniquement, importées depuis des fixtures locales.
- Les stories `Écrans/` se rendent au format de la maquette :

```tsx
const meta = {
  title: 'Écrans/EmployeeDashboard',
  component: EmployeeDashboard,
  globals: { viewport: { value: 'desktop' } },
} satisfies Meta<typeof EmployeeDashboard>
```

  Les écrans mobiles (`Écrans/MobileMyLeave`, `Écrans/MobileApplyForLeave`) utilisent `globals: { viewport: { value: 'mobile' } }` (390 × 844).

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

La page `/#/fondations` de l'app (`src/foundations/`) affiche tous les tokens.

## Tests et qualité

```sh
npm run lint && npm run typecheck && npm test && npm run build && npm run build-storybook
```

- Tests unitaires : Vitest + Testing Library (jsdom), un fichier `*.test.tsx` à côté de chaque composant, plus `src/App.test.tsx` pour l'app de démo.
- Accessibilité : onglet « Accessibility » de Storybook (addon a11y).
