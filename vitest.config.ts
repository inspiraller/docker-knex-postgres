import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Global test timeout (default: 5000ms)
    testTimeout: 10000,

    // Hook timeouts
    hookTimeout: 10000,

    // Teardown timeout
    teardownTimeout: 10000,
    coverage: {
      provider: 'istanbul',
      reporter: ['text', 'html', 'clover', 'json'],
      reportsDirectory: './coverage',
      include: ['src/**/*.ts*'],
      exclude: [
        'node_modules',
        'redis',
        '__tests__',
        'src/lib/axe.js',
        'src/messages/*',
        'src/types/*',
      ],
    },
    globals: true,
    environment: 'node',
    // Run tests sequentially to avoid database conflicts
    sequence: {
      concurrent: false,
    },
    setupFiles: ['./vitest/setup.ts'],
    include: ['__tests__/**/*.{test,spec}.{js,ts}'], // Include test files in __tests__ folder
  },
  json: {
    stringify: false,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@db': path.resolve(__dirname, './db'),
      '@public': path.resolve(__dirname, './public'),
      '@tests': path.resolve(__dirname, './__tests__'),
    },
  },
});
