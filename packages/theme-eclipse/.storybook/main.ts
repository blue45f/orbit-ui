import { createRequire } from 'node:module'
import { dirname, join } from 'path'

import { mergeConfig } from 'vite'

import type { StorybookConfig } from '@storybook/react-vite'

const require = createRequire(import.meta.url)

const config: StorybookConfig = {
  stories: [
    '../src/**/*.stories.@(ts|tsx)',
    '../*.mdx',
    '../../core/src/**/primitives/**/*.stories.@(ts|tsx)',
  ],
  addons: [
    getAbsolutePath('@storybook/addon-links'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-docs'),
  ],
  framework: getAbsolutePath('@storybook/react-vite'),
  typescript: {
    docgenSpecifier: 'typescript-docgen',
  },
  docs: {},
  viteFinal: async (viteConfig) =>
    mergeConfig(viteConfig, {
      build: {
        chunkSizeWarningLimit: 2000,
        rollupOptions: {
          onwarn(warning: { code?: string; id?: string }, warn: (warning: unknown) => void) {
            if (warning.code === 'EVAL' && warning.id?.includes('@storybook/core')) {
              return
            }

            warn(warning)
          },
        },
      },
    }),
}

function getAbsolutePath(value: string) {
  return dirname(require.resolve(join(value, 'package.json')))
}

export default config
