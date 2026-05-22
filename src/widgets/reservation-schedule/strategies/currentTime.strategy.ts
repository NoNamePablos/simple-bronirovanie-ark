import type { BookingRestaurant } from '@/entities/booking'
import { getCurrentMinutesInTimezone, getMinutesFromTime } from '@/shared/lib/time'
import { SCHEDULE_PIXELS_PER_MINUTE } from '../model/schedule.constants'

export interface CurrentTimeStrategyContext {
  currentDayId?: string
  restaurant: BookingRestaurant
  selectedDayId: string
}

export const getCurrentTimeOffset = (context: CurrentTimeStrategyContext): number | undefined => {
  if (!context.currentDayId || context.selectedDayId !== context.currentDayId)
    return undefined

  const currentMinutes = getCurrentMinutesInTimezone(context.restaurant.timezone)
  const openingMinutes = getMinutesFromTime(context.restaurant.openingTime)
  const closingMinutes = getMinutesFromTime(context.restaurant.closingTime)

  if (currentMinutes < openingMinutes || currentMinutes > closingMinutes)
    return undefined

  return (currentMinutes - openingMinutes) * SCHEDULE_PIXELS_PER_MINUTE
}
