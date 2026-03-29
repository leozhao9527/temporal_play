import path from 'node:path';

import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    setupFiles: [path.join(__dirname, 'tests', 'tests.setup.ts')],
    include: ['tests/**/*.{spec,test}.ts(x)?'],
    coverage: {
      include: ['src/**/*'],
      exclude: ['**/.DS_Store', '**/.git/**', '**/node_modules/**'],
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [],
});
