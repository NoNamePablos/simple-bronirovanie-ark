import { cva } from 'class-variance-authority'

export const APP_EVENT_CARD_TYPE = {
  BANQUET: 'banquet',
  BOOKING: 'booking',
  ORDER: 'order',
  QUEUE: 'queue',
} as const

export const appEventCardVariants = cva(
  [
    'relative flex h-20 w-20 overflow-hidden rounded-card text-app-text',
    'text-left shadow-none',
  ],
  {
    defaultVariants: {
      type: 'order',
    },
    variants: {
      type: {
        banquet: 'bg-event-banquet/15',
        booking: 'bg-event-booking/15',
        order: 'bg-event-order/15',
        queue: 'bg-event-queue/15',
      },
    },
  },
)

export const appEventCardBorderVariants = cva('w-0.5 shrink-0', {
  defaultVariants: {
    type: 'order',
  },
  variants: {
    type: {
      banquet: 'bg-event-banquet',
      booking: 'bg-event-booking',
      order: 'bg-event-order',
      queue: 'bg-event-queue',
    },
  },
})
