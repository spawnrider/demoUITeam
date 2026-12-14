import type { Preview } from '@storybook/react-vite'
// Mêmes styles globaux que src/main.tsx : police Inter, reset et tokens.
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '../src/styles/global.css'

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
    options: {
      storySort: {
        order: ['Fondations', 'Atomes', 'Molécules', 'Organismes', 'Écrans'],
      },
    },
    viewport: {
      // Format de la maquette (frame 24:735). Les stories `Écrans/` l'appliquent
      // via `globals: { viewport: { value: 'desktop' } }`.
      options: {
        desktop: {
          name: 'Desktop 1440 × 900 (maquette)',
          styles: { width: '1440px', height: '900px' },
          type: 'desktop',
        },
      },
    },
  },
}

export default preview
