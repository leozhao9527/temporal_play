import { defineConfig } from 'tsdown';

const baseConfig = {
  entry: ['src/index.ts'],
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
