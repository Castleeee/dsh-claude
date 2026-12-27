import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

/**
 * DSH 0.2.3 moved ui-primitives / ui-slots / ui-dockkit to dynamic Client
 * plugin packages: their package root is now an empty Node (Host) entry and
 * `lib/client.js` is a `window.__ModuleLoader__.load({...})` browser chunk.
 * Node tests cannot execute that chunk, so resolve the `/client` specifier to
 * the package's shipped TypeScript source, the same way the DSH repo does in
 * its own tsconfig paths.
 */
const clientSource = (pkg: string): string =>
  fileURLToPath(new URL(`./node_modules/@deepseek-ai/${pkg}/src/client/index.ts`, import.meta.url))

export default defineConfig({
  resolve: {
    alias: [
      { find: /^@deepseek-ai\/dsh-client-ui-primitives\/client$/, replacement: clientSource('dsh-client-ui-primitives') },
      { find: /^@deepseek-ai\/dsh-client-ui-slots\/client$/, replacement: clientSource('dsh-client-ui-slots') },
      { find: /^@deepseek-ai\/dsh-client-ui-dockkit\/client$/, replacement: clientSource('dsh-client-ui-dockkit') },
    ],
  },
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts', 'test/**/*.test.tsx'],
    server: {
      deps: {
        inline: ['@deepseek-ai/dsh-client-ui-primitives', '@deepseek-ai/dsh-client-ui-slots'],
      },
    },
    coverage: { enabled: false },
  },
})
