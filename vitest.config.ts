import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // Most suites are pure logic; the OG test exercises Takumi directly. A DOM
    // global is enough, and loading the app's plugin chain would rebuild fonts.
    environment: 'happy-dom',
    include: ['src/**/*.test.ts', 'plugins/**/*.test.ts'],
  },
})
