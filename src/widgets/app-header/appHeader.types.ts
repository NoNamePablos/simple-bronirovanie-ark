import type { AppTheme } from '@/shared/lib/theme'

export interface AppHeaderProps {
  restaurantName?: string
  searchPlaceholder?: string
  searchValue?: string
  theme?: AppTheme
}

export interface AppHeaderEmits {
  logout: []
  toggleTheme: []
  updateSearch: [value: string]
}
