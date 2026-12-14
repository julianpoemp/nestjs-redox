import { defineConfig } from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/apps/demo-fastify-e2e',
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    name: 'demo-fastify-e2e',
    watch: false,
    globals: true,
    environment: 'node',
    passWithNoTests: true,
    testTimeout: 30000,
    globalSetup: ['./src/support/global-setup.ts'],
    setupFiles: ['./src/support/test-setup.ts'],
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: '../../coverage/demo-fastify-e2e',
      provider: 'v8' as const,
    },
  },
}));
