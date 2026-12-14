/** Catalogue des composants : Storybook local par défaut, surchargeable avec VITE_STORYBOOK_URL. */
export const storybookUrl: string = import.meta.env.VITE_STORYBOOK_URL ?? 'http://localhost:6006'

/** Route de la page des tokens. Toute autre adresse affiche le dashboard (cibles de navigation factices, Q10). */
export const foundationsHash = '#/fondations'
