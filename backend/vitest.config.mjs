import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    // Some tests only take the mocked-runner path when a key is set; the key is never sent anywhere.
    env: { ADAPTION_API_KEY: 'test-key-not-real' },
    include: ['tests/**/*.test.ts'],
    clearMocks: true,
    restoreMocks: true
  }
});
