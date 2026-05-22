import type { UserConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const GITHUB_PAGES_BASE_PATH = '/simple-bronirovanie-ark/'

export default defineConfig(({ command }): UserConfig => ({
  base: command === 'build' ? GITHUB_PAGES_BASE_PATH : '/',
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@use "@/app/styles/abstracts/index" as *;\n',
      },
    },
  },
}))
