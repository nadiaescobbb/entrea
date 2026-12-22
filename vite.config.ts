/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
  },
  test: {
    // Los tests E2E de tests/e2e los corre Playwright, no Vitest.
    include: ['src/**/*.test.{ts,tsx}'],
    environment: 'node',
  },
})
