/** Catalogue des composants : Storybook local par défaut, surchargeable avec VITE_STORYBOOK_URL. */
export const storybookUrl: string = import.meta.env.VITE_STORYBOOK_URL ?? 'http://localhost:6006'

/** Route de la page des tokens (voir aussi `src/routes.ts`). */
export const foundationsHash = '#/fondations'
