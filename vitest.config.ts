import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // The suites are pure logic (URL/XML contracts, the 目次 ink state machine)
    // plus one DOMParser assertion, so a DOM global is all that is needed —
    // loading the app's Vite plugin chain here would rebuild fonts on every run.
    environment: 'happy-dom',
    include: ['src/**/*.test.ts', 'plugins/**/*.test.ts'],
  },
})
