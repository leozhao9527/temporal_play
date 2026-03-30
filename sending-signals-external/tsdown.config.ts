import { defineConfig } from 'tsdown';

const baseConfig = {
  entry: [
    'src/client.ts',
    'src/worker.ts',
    'src/workflows/index.ts',
    'src/signal-trigger.ts',
  ],
  sourcemap: true,
  unbundle: true,
  alias: {
    '@': 'src',
    '@tests/*': 'tests/*',
  },
  outputOptions: {
    entryFileNames: '[name].js',
    chunkFileNames: '[name].js',
  },
} satisfies Parameters<typeof defineConfig>[0];

export default defineConfig([
  {
    ...baseConfig,
    format: 'esm',
    target: ['esnext'],
    outDir: 'dist',
  },
]);
