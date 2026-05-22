const iconModules = import.meta.glob('./assets/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
})

export const APP_ICON_NAME = {
  exit: 'exit',
  minus: 'minus',
  phone: 'phone',
  plus: 'plus',
  search: 'search',
  sun: 'sun',
} as const

export const APP_ICON_SIZE = {
  M: 'm',
  S: 's',
  XS: 'xs',
} as const

export const APP_ICON_SVG = Object.fromEntries(
  Object.entries(iconModules).map(([path, svg]) => [
    path.replace('./assets/', '').replace('.svg', ''),
    svg,
  ]),
) as Record<keyof typeof APP_ICON_NAME, string>
