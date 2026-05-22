import type { ReservationScheduleGrid, ReservationScheduleScaleConfig } from '../model/reservationSchedule.types'
import { DESIGN_TOKENS } from '@/shared/config/designTokens'
import { SCHEDULE_HEADER_HEIGHT } from '../model/schedule.constants'

export const createScheduleGrid = (
  columnsCount: number,
  rowsCount: number,
  scale: ReservationScheduleScaleConfig,
): ReservationScheduleGrid => {
  const safeColumnsCount = Math.max(columnsCount, 1)
  const safeRowsCount = Math.max(rowsCount, 1)
  const widthPx = DESIGN_TOKENS.timeAxisWidth + scale.tableColumnWidthPx * safeColumnsCount
  const minHeightPx = SCHEDULE_HEADER_HEIGHT + safeRowsCount * scale.timeSlotHeightPx

  return {
    gridTemplateColumns: `${DESIGN_TOKENS.timeAxisWidth}px repeat(${safeColumnsCount}, ${scale.tableColumnWidthPx}px)`,
    gridTemplateRows: `${SCHEDULE_HEADER_HEIGHT}px repeat(${safeRowsCount}, ${scale.timeSlotHeightPx}px)`,
    minHeightPx,
    tableColumnWidthPx: scale.tableColumnWidthPx,
    timeAxisWidthPx: DESIGN_TOKENS.timeAxisWidth,
    timeSlotHeightPx: scale.timeSlotHeightPx,
    widthPx,
  }
}
