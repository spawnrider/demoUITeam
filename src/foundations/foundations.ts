// Inventaire des tokens affichés par la page de démo. Les valeurs vivent dans
// src/styles/tokens.css ; ici on ne liste que les noms, pour l'affichage.

export type TokenEntry = {
  token: string
  figma: string
  provisional?: boolean
}

export type TypeEntry = TokenEntry & {
  label: string
  spec: string
  uppercase?: boolean
}

export const colorTokens: TokenEntry[] = [
  { token: '--color-bg-app', figma: 'bg/app' },
  { token: '--color-bg-surface', figma: 'bg/surface' },
  { token: '--color-border-default', figma: 'border/default' },
  { token: '--color-border-strong', figma: 'border/strong' },
  { token: '--color-text-primary', figma: 'text/primary' },
  { token: '--color-text-secondary', figma: 'text/secondary' },
  { token: '--color-text-inverse', figma: 'text/inverse' },
  { token: '--color-brand-600', figma: 'brand/600' },
  { token: '--color-brand-50', figma: 'brand/50' },
  { token: '--color-brand-700', figma: 'brand/700' },
  { token: '--color-accent-500', figma: 'accent/500' },
  { token: '--color-progress-track', figma: 'progress/track' },
  { token: '--color-status-pending-bg', figma: 'status/pending-bg' },
  { token: '--color-status-pending-fg', figma: 'status/pending-fg' },
  { token: '--color-status-approved-bg', figma: 'status/approved-bg' },
  { token: '--color-status-approved-fg', figma: 'status/approved-fg' },
  { token: '--color-status-rejected-bg', figma: 'status/rejected-bg' },
  { token: '--color-status-rejected-fg', figma: 'status/rejected-fg' },
  { token: '--color-status-cancelled-bg', figma: 'status/cancelled-bg' },
  { token: '--color-status-cancelled-fg', figma: 'status/cancelled-fg' },
  { token: '--color-type-casual-bg', figma: 'type/casual-bg' },
  { token: '--color-type-casual-fg', figma: 'type/casual-fg' },
  { token: '--color-type-sick-bg', figma: 'type/sick-bg' },
  { token: '--color-type-sick-fg', figma: 'type/sick-fg' },
  { token: '--color-type-earned-bg', figma: 'type/earned-bg' },
  { token: '--color-type-earned-fg', figma: 'type/earned-fg' },
  { token: '--color-type-holiday-bg', figma: 'type/holiday-bg' },
  { token: '--color-type-holiday-fg', figma: 'type/holiday-fg' },
]

export const typeTokens: TypeEntry[] = [
  { token: '--font-display', figma: 'Display / 32', label: 'Display', spec: '32 / 40 · Semi Bold' },
  { token: '--font-heading', figma: 'Heading / 24', label: 'Heading', spec: '24 / 32 · Semi Bold' },
  { token: '--font-title', figma: 'Title / 18', label: 'Title', spec: '18 / 26 · Semi Bold' },
  { token: '--font-subtitle', figma: 'Subtitle / 16', label: 'Subtitle', spec: '16 / 24 · Semi Bold' },
  { token: '--font-body', figma: 'Body / 14 Regular', label: 'Body regular', spec: '14 / 20 · Regular' },
  { token: '--font-body-medium', figma: 'Body / 14 Medium', label: 'Body medium', spec: '14 / 20 · Medium' },
  { token: '--font-body-semibold', figma: 'Body / 14 Semibold', label: 'Body semibold', spec: '14 / 20 · Semi Bold' },
  { token: '--font-label', figma: 'Label / 13 Medium', label: 'Label', spec: '13 / 18 · Medium' },
  { token: '--font-caption', figma: 'Caption / 12 Regular', label: 'Caption', spec: '12 / 16 · Regular' },
  { token: '--font-caption-medium', figma: 'Caption / 12 Medium', label: 'Caption medium', spec: '12 / 16 · Medium' },
  {
    token: '--font-overline',
    figma: 'Overline / 10',
    label: 'Overline',
    spec: '10 / 14 · Medium, +8% tracking',
    uppercase: true,
  },
  {
    token: '--font-caption-semibold',
    figma: 'pastille de rôle, initiales',
    label: 'Caption semibold',
    spec: '12 / 16 · Semi Bold',
    provisional: true,
  },
  {
    token: '--font-title-bold',
    figma: 'logotype « Cadence »',
    label: 'Cadence',
    spec: '18 / 26 · Bold',
    provisional: true,
  },
  {
    token: '--font-label-semibold',
    figma: 'nom du profil',
    label: 'Label semibold',
    spec: '13 / 16 · Semi Bold',
    provisional: true,
  },
  {
    token: '--font-micro',
    figma: 'rôle du profil',
    label: 'Micro',
    spec: '11 / 13 · Regular',
    provisional: true,
  },
  { token: '--font-hero', figma: 'titre du panneau de marque 24:694', label: 'Hero', spec: '44 / 52 · Semi Bold' },
  { token: '--font-lead', figma: 'accroche 24:695', label: 'Lead', spec: '17 / 21 · Regular' },
  { token: '--font-logo-lg', figma: 'logotype de connexion 24:692', label: 'Cadence', spec: '22 / 27 · Bold' },
  {
    token: '--font-label-strong',
    figma: 'bouton sm 6:195, titre d’alerte 9:514',
    label: 'Label strong',
    spec: '13 / 16 · Semi Bold',
  },
  { token: '--font-body-sm', figma: 'Body 13 Regular 26:1294', label: 'Body small', spec: '13 / 16 · Regular' },
  { token: '--font-micro-medium', figma: 'onglet mobile 17:567', label: 'Micro medium', spec: '11 / 13 · Medium' },
  {
    token: '--font-micro-semibold',
    figma: 'onglet mobile actif 17:572',
    label: 'Micro semibold',
    spec: '11 / 13 · Semi Bold',
  },
]

export const spaceTokens: TokenEntry[] = [
  { token: '--space-0-5', figma: '2', provisional: true },
  { token: '--space-1', figma: '4' },
  { token: '--space-1-5', figma: '6', provisional: true },
  { token: '--space-2', figma: '8' },
  { token: '--space-2-5', figma: '10', provisional: true },
  { token: '--space-3', figma: '12' },
  { token: '--space-3-5', figma: '14', provisional: true },
  { token: '--space-4', figma: '16' },
  { token: '--space-5', figma: '20', provisional: true },
  { token: '--space-6', figma: '24' },
  { token: '--space-8', figma: '32' },
  { token: '--space-10', figma: '40' },
  { token: '--space-12', figma: '48' },
  { token: '--space-16', figma: '64' },
]

export const radiusTokens: TokenEntry[] = [
  { token: '--radius-2xs', figma: '2 · mini-barre de solde' },
  { token: '--radius-xs', figma: '4 · case à cocher, puce' },
  { token: '--radius-sm-minus', figma: '6 · barres du graphique' },
  { token: '--radius-sm', figma: '8 · Buttons, inputs' },
  { token: '--radius-sm-plus', figma: '10 · profil, logo de connexion' },
  { token: '--radius-md', figma: '12 · Cards, panels' },
  { token: '--radius-full', figma: '999 · Pills, avatars' },
]

// Alias sémantiques : pas de variable Figma propre, ils pointent sur une couleur
// existante (`figma` indique la source).
export const aliasTokens: TokenEntry[] = [
  { token: '--color-danger', figma: 'status/rejected-fg · erreurs' },
  { token: '--color-chart-late', figma: 'status/pending-fg · retard' },
  { token: '--color-scrim', figma: 'text/primary à 45 % · voile' },
]
