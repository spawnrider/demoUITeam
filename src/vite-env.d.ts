/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Adresse du catalogue Storybook reliée depuis l'app (défaut : http://localhost:6006). */
  readonly VITE_STORYBOOK_URL?: string
}
