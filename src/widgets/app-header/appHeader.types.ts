export interface AppHeaderProps {
  restaurantName?: string
  searchPlaceholder?: string
  searchValue?: string
  title: string
}

export interface AppHeaderEmits {
  logout: []
  toggleTheme: []
  updateSearch: [value: string]
}
