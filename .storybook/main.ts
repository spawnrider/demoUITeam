import type { StorybookConfig } from '@storybook/react-vite'

// Storybook réutilise vite.config.ts (plugin React, CSS Modules).
const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y'],
}

export default config
