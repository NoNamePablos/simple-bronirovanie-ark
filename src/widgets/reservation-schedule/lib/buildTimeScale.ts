import type { ReservationScheduleTimeSlot } from '../model/reservationSchedule.types'
import { formatMinutesAsTime, getMinutesFromTime } from '@/shared/lib/time'
import { SCHEDULE_SLOT_MINUTES } from '../model/schedule.constants'

export const buildTimeScale = (openingTime: string, closingTime: string): ReservationScheduleTimeSlot[] => {
  const openingMinutes = getMinutesFromTime(openingTime)
  const closingMinutes = getMinutesFromTime(closingTime)
  const slots: ReservationScheduleTimeSlot[] = []

  for (let minutes = openingMinutes; minutes <= closingMinutes; minutes += SCHEDULE_SLOT_MINUTES) {
    slots.push({
      id: formatMinutesAsTime(minutes),
      label: formatMinutesAsTime(minutes),
    })
  }

  return slots
}
