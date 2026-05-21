import type { Router } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from '@/app/router/routes'

export const createAppRouter = (): Router => createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ left: 0, top: 0 }),
})
