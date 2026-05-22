import { cva } from 'class-variance-authority'

export const APP_BADGE_APPEARANCE = {
  NEUTRAL: 'neutral',
  PRIMARY: 'primary',
  PRIMARY_RESERVE: 'primary-reserve',
  SUCCESS: 'success',
} as const

export const appBadgeVariants = cva(
  'inline-flex h-3 max-w-full items-center rounded-card px-0.5 text-[8px] leading-2 font-semibold whitespace-nowrap',
  {
    defaultVariants: {
      appearance: 'neutral',
    },
    variants: {
      appearance: {
        'neutral': 'bg-white/[0.12] text-app-text',
        'primary': 'bg-brand text-app-text',
        'primary-reserve': 'bg-event-queue/10 text-event-queue',
        'success': 'bg-[#4ac99b52] text-app-text',
      },
    },
  },
)
