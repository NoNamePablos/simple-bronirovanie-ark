import type { BookingRestaurant } from '@/entities/booking'
import { formatMinutesAsTime, getCurrentMinutesInTimezone, getMinutesFromTime } from '@/shared/lib/time'

export interface CurrentTimeState {
  label: string
  offsetPx: number
}

export interface CurrentTimeStrategyContext {
  currentDate: Date
  currentDayId?: string
  pixelsPerMinute: number
  restaurant: BookingRestaurant
  selectedDayId: string
}

export const getCurrentTimeState = (context: CurrentTimeStrategyContext): CurrentTimeState | undefined => {
  if (!context.currentDayId || context.selectedDayId !== context.currentDayId)
    return undefined

  const currentMinutes = getCurrentMinutesInTimezone(context.restaurant.timezone, context.currentDate)
  const openingMinutes = getMinutesFromTime(context.restaurant.openingTime)
  const closingMinutes = getMinutesFromTime(context.restaurant.closingTime)

  if (currentMinutes < openingMinutes || currentMinutes > closingMinutes)
    return undefined

  return {
    label: formatMinutesAsTime(currentMinutes),
    offsetPx: (currentMinutes - openingMinutes) * context.pixelsPerMinute,
  }
}
