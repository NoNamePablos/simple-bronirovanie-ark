import type { BookingEvent } from '@/entities/booking'
import { DESIGN_TOKENS } from '@/shared/config/designTokens'
import { SCHEDULE_PIXELS_PER_MINUTE } from '../model/schedule.constants'

export interface ScheduleEventRange {
  heightPx: number
  topPx: number
}

export interface InvalidRangeStrategyContext {
  openingMinutes: number
}

/**
 * Некорректные интервалы не скрываются: карточка остается на времени начала
 * с минимальной безопасной высотой, чтобы таблица не ломалась.
 */
export const getEventRange = (event: BookingEvent, context: InvalidRangeStrategyContext): ScheduleEventRange => {
  const topPx = Math.max(event.startMinutes - context.openingMinutes, 0) * SCHEDULE_PIXELS_PER_MINUTE

  if (event.isInvalidRange) {
    return {
      heightPx: DESIGN_TOKENS.minEventHeight,
      topPx,
    }
  }

  return {
    heightPx: Math.max((event.endMinutes - event.startMinutes) * SCHEDULE_PIXELS_PER_MINUTE, DESIGN_TOKENS.minEventHeight),
    topPx,
  }
}
