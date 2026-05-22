import { cva } from 'class-variance-authority'

export const APP_BUTTON_APPEARANCE = {
  NEUTRAL: 'neutral',
  PRIMARY: 'primary',
} as const

export const APP_BUTTON_SIZE = {
  L: 'l',
  M: 'm',
  S: 's',
  XS: 'xs',
} as const

export const appButtonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center',
    'border border-transparent text-app-text transition-colors',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    compoundVariants: [
      {
        class: 'gap-1.5',
        iconButton: false,
        size: 'xs',
      },
      {
        class: 'gap-1.5',
        iconButton: false,
        size: 's',
      },
      {
        class: 'gap-2',
        iconButton: false,
        size: 'm',
      },
      {
        class: 'gap-2',
        iconButton: false,
        size: 'l',
      },
    ],
    defaultVariants: {
      appearance: 'neutral',
      iconButton: false,
      size: 'm',
    },
    variants: {
      appearance: {
        neutral: 'bg-white/[0.08] hover:bg-white/[0.12]',
        primary: 'bg-brand hover:bg-brand/90',
      },
      iconButton: {
        false: '',
        true: '',
      },
      size: {
        l: 'h-14 rounded-[12px] px-9 text-[17px] leading-7 font-semibold',
        m: 'h-11 rounded-[12px] px-6 text-[17px] leading-7 font-semibold',
        s: 'h-8 rounded-[8px] px-3 text-base leading-6 font-normal',
        xs: 'h-6 rounded-card px-1.5 text-[11px] leading-4 font-normal',
      },
    },
  },
)

export const appIconButtonVariants = cva('', {
  defaultVariants: {
    size: 'm',
  },
  variants: {
    size: {
      l: 'w-14 px-0',
      m: 'w-11 px-0',
      s: 'w-8 px-0',
      xs: 'w-6 px-0',
    },
  },
})

export const APP_BUTTON_ICON_SIZE = {
  l: 'm',
  m: 'm',
  s: 'm',
  xs: 's',
} as const
