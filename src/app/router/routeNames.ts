export const APP_ROUTE_NAMES = {
  BOOKINGS: 'bookings',
} as const

export type AppRouteName = typeof APP_ROUTE_NAMES[keyof typeof APP_ROUTE_NAMES]
