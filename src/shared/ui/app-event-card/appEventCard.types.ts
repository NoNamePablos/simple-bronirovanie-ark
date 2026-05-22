import type { VariantProps } from 'class-variance-authority'
import type { APP_EVENT_CARD_TYPE, appEventCardVariants } from './appEventCard.constants'
import type { AppBadgeAppearance } from '@/shared/ui/app-badge'

export type AppEventCardType = typeof APP_EVENT_CARD_TYPE[keyof typeof APP_EVENT_CARD_TYPE]

export type AppEventCardVariants = VariantProps<typeof appEventCardVariants>

export interface AppEventCardProps {
  badge?: string
  badgeAppearance?: AppBadgeAppearance
  eventNumber?: string
  guestName?: string
  peopleCount?: string
  phone?: string
  time: string
  title: string
  type?: AppEventCardType
}
