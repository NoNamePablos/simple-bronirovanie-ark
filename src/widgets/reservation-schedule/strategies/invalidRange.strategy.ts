import type { BookingEvent } from '@/entities/booking'

export interface ScheduleEventRange {
  heightPx: number
  topPx: number
}

export interface InvalidRangeStrategyContext {
  minEventHeightPx: number
  openingMinutes: number
  pixelsPerMinute: number
}

export const getEventRange = (event: BookingEvent, context: InvalidRangeStrategyContext): ScheduleEventRange => {
  const topPx = Math.max(event.startMinutes - context.openingMinutes, 0) * context.pixelsPerMinute

  if (event.isInvalidRange) {
    return {
      heightPx: context.minEventHeightPx,
      topPx,
    }
  }

  return {
    heightPx: Math.max((event.endMinutes - event.startMinutes) * context.pixelsPerMinute, context.minEventHeightPx),
    topPx,
  }
}
