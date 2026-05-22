import type { BookingEvent, BookingEventKind } from '@/entities/booking'
import type { AppBadgeAppearance, AppEventCardProps } from '@/shared/ui'
import { BOOKING_EVENT_KIND, BOOKING_ORDER_STATUS } from '@/entities/booking'
import { formatIsoTime, formatIsoTimeRange } from '@/shared/lib/time'

const EVENT_BADGE_APPEARANCE_BY_KIND: Record<BookingEventKind, AppBadgeAppearance> = {
  [BOOKING_EVENT_KIND.BANQUET]: 'neutral',
  [BOOKING_EVENT_KIND.BOOKING]: 'primary',
  [BOOKING_EVENT_KIND.ORDER]: 'neutral',
  [BOOKING_EVENT_KIND.QUEUE]: 'primary-reserve',
}

const getBadgeAppearance = (event: BookingEvent): AppBadgeAppearance => {
  if (event.status === BOOKING_ORDER_STATUS.BILL)
    return 'success'

  return EVENT_BADGE_APPEARANCE_BY_KIND[event.kind]
}

const getDisplayPhone = (phone?: string): string | undefined => {
  if (!phone)
    return undefined

  return phone.slice(-4)
}

const getEventDisplayTime = (event: BookingEvent): string => {
  if (event.isInvalidRange)
    return `${formatIsoTime(event.startTime)} · время уточняется`

  return formatIsoTimeRange(event.startTime, event.endTime)
}

export const getEventCardProps = (event: BookingEvent): AppEventCardProps => ({
  badge: event.badge,
  badgeAppearance: getBadgeAppearance(event),
  eventNumber: event.source === 'reservation' ? `№${event.sourceId}` : undefined,
  guestName: event.guestName,
  isInvalidRange: event.isInvalidRange,
  peopleCount: event.peopleCount ? `${event.peopleCount}чел` : undefined,
  phone: getDisplayPhone(event.phone),
  time: getEventDisplayTime(event),
  title: event.title,
  type: event.kind,
})
