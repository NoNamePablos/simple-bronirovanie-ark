import type { ReservationScheduleScaleConfig } from './reservationSchedule.types'
import { DESIGN_TOKENS } from '@/shared/config/designTokens'

export const SCHEDULE_SLOT_MINUTES = 30

export const SCHEDULE_INTERSECTION_WINDOW_MINUTES = 30

export const SCHEDULE_HEADER_HEIGHT = 48

export const SCHEDULE_EVENT_GAP = DESIGN_TOKENS.overlapOffset

export const SCHEDULE_CURRENT_TIME_UPDATE_INTERVAL_MS = 1000

export const SCHEDULE_SCALE_LEVELS = [
  {
    id: 'compact',
    minEventHeightPx: 28,
    tableColumnWidthPx: 72,
    timeSlotHeightPx: 36,
  },
  {
    id: 'default',
    minEventHeightPx: DESIGN_TOKENS.minEventHeight,
    tableColumnWidthPx: DESIGN_TOKENS.tableColumnWidth,
    timeSlotHeightPx: DESIGN_TOKENS.timeSlotHeight,
  },
  {
    id: 'comfortable',
    minEventHeightPx: 36,
    tableColumnWidthPx: 96,
    timeSlotHeightPx: 48,
  },
] satisfies ReservationScheduleScaleConfig[]

export const SCHEDULE_MIN_SCALE_INDEX = 0

export const SCHEDULE_DEFAULT_SCALE_INDEX = 1

export const SCHEDULE_MAX_SCALE_INDEX = SCHEDULE_SCALE_LEVELS.length - 1

export const getScheduleScaleConfig = (scaleIndex: number): ReservationScheduleScaleConfig => {
  return SCHEDULE_SCALE_LEVELS[Math.min(Math.max(scaleIndex, SCHEDULE_MIN_SCALE_INDEX), SCHEDULE_MAX_SCALE_INDEX)]
}

export const getSchedulePixelsPerMinute = (scale: ReservationScheduleScaleConfig): number => {
  return scale.timeSlotHeightPx / SCHEDULE_SLOT_MINUTES
}
