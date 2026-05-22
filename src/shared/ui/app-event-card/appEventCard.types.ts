import type { APP_EVENT_CARD_TYPE } from './appEventCard.constants'
import type { AppBadgeAppearance } from '@/shared/ui/app-badge'

export type AppEventCardType = typeof APP_EVENT_CARD_TYPE[keyof typeof APP_EVENT_CARD_TYPE]

export interface AppEventCardProps {
  badge?: string
  badgeAppearance?: AppBadgeAppearance
  eventNumber?: string
  guestName?: string
  isInvalidRange?: boolean
  peopleCount?: string
  phone?: string
  revealOnHover?: boolean
  showBadge?: boolean
  showEventNumber?: boolean
  showPhone?: boolean
  showTime?: boolean
  showTitle?: boolean
  time: string
  title: string
  type?: AppEventCardType
}
