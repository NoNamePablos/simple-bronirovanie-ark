import type { ComputedRef } from 'vue'
import { useColorMode } from '@vueuse/core'
import { computed } from 'vue'

export type AppTheme = 'dark' | 'light'

interface AppThemeController {
  currentTheme: ComputedRef<AppTheme>
  isDarkTheme: ComputedRef<boolean>
  toggleTheme: () => void
}

export const useAppTheme = (): AppThemeController => {
  const colorMode = useColorMode<AppTheme>({
    attribute: 'data-theme',
    initialValue: 'dark',
    storageKey: 'booking-schedule-theme',
  })

  const currentTheme = computed<AppTheme>(() => {
    return colorMode.state.value === 'light' ? 'light' : 'dark'
  })

  const isDarkTheme = computed<boolean>(() => currentTheme.value === 'dark')

  const toggleTheme = (): void => {
    colorMode.value = isDarkTheme.value ? 'light' : 'dark'
  }

  return {
    currentTheme,
    isDarkTheme,
    toggleTheme,
  }
}
