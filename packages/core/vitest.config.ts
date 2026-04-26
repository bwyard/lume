import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts', 'tests/**/*.test-d.ts'],
    benchmark: {
      include: ['tests/**/*.bench.ts'],
    },
    typecheck: {
      tsconfig: './tsconfig.test.json',
    },
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      exclude: ['src/testing/**'],
      thresholds: {
        lines: 100,
        functions: 100,
        branches: 85,
        statements: 100,
      },
    },
  },
})
