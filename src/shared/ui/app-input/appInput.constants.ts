import { cva } from 'class-variance-authority'

export const APP_INPUT_SIZE = {
  L: 'l',
  M: 'm',
  S: 's',
} as const

export const APP_INPUT_ICON_CLASS = {
  l: 'size-7',
  m: 'size-7',
  s: 'size-5',
} as const

export const appInputRootVariants = cva(
  [
    'inline-flex w-full items-center border border-grid-line bg-[#1b1b1d] text-app-text',
    'transition-colors focus-within:border-white/35',
    'has-disabled:opacity-50',
  ],
  {
    defaultVariants: {
      size: 'm',
    },
    variants: {
      size: {
        l: 'h-14 gap-4 rounded-[8px] px-4',
        m: 'h-11 gap-3 rounded-[8px] px-3',
        s: 'h-7 gap-2 rounded-[8px] px-2',
      },
    },
  },
)

export const appInputControlVariants = cva(
  [
    'min-w-0 flex-1 bg-transparent text-app-text outline-none',
    'placeholder:text-white/65 disabled:cursor-not-allowed',
  ],
  {
    defaultVariants: {
      size: 'm',
    },
    variants: {
      size: {
        l: 'text-base leading-6',
        m: 'text-base leading-6',
        s: 'text-[11px] leading-[14px]',
      },
    },
  },
)
