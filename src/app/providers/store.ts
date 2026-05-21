import type { Pinia } from 'pinia'
import { createPinia } from 'pinia'

export const createAppStore = (): Pinia => createPinia()
