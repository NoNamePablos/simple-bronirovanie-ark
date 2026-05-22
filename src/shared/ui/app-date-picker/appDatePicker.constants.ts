import { cva } from 'class-variance-authority'

export const APP_DATE_PICKER_APPEARANCE = {
  NEUTRAL: 'neutral',
  PRIMARY: 'primary',
} as const

export const appDatePickerVariants = cva(
  [
    'inline-flex h-9 min-w-[66px] flex-col items-start justify-center rounded-[8px]',
    'px-2 py-1 text-app-text transition-colors',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    defaultVariants: {
      appearance: 'neutral',
    },
    variants: {
      appearance: {
        neutral: 'bg-white/[0.04] hover:bg-white/[0.08]',
        primary: 'bg-brand hover:bg-brand/90',
      },
    },
  },
)
