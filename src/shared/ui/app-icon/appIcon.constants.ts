import { cva } from 'class-variance-authority'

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

export const APP_ICON_SVG = Object.fromEntries(
  Object.entries(iconModules).map(([path, svg]) => [
    path.replace('./assets/', '').replace('.svg', ''),
    svg,
  ]),
) as Record<keyof typeof APP_ICON_NAME, string>

export const appIconVariants = cva('inline-block shrink-0 text-current', {
  defaultVariants: {
    size: 's',
  },
  variants: {
    size: {
      m: 'size-6',
      s: 'size-4',
      xs: 'size-3',
    },
  },
})
