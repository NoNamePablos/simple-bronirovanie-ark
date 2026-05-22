import type { ReservationScheduleGrid } from '../model/reservationSchedule.types'
import { DESIGN_TOKENS } from '@/shared/config/designTokens'
import { SCHEDULE_HEADER_HEIGHT } from '../model/schedule.constants'

export const createScheduleGrid = (columnsCount: number, rowsCount: number): ReservationScheduleGrid => {
  const safeColumnsCount = Math.max(columnsCount, 1)
  const safeRowsCount = Math.max(rowsCount, 1)
  const widthPx = DESIGN_TOKENS.timeAxisWidth + safeColumnsCount * DESIGN_TOKENS.tableColumnWidth
  const minHeightPx = SCHEDULE_HEADER_HEIGHT + safeRowsCount * DESIGN_TOKENS.timeSlotHeight

  return {
    gridTemplateColumns: `${DESIGN_TOKENS.timeAxisWidth}px repeat(${safeColumnsCount}, ${DESIGN_TOKENS.tableColumnWidth}px)`,
    gridTemplateRows: `${SCHEDULE_HEADER_HEIGHT}px repeat(${safeRowsCount}, ${DESIGN_TOKENS.timeSlotHeight}px)`,
    minHeightPx,
    tableColumnWidthPx: DESIGN_TOKENS.tableColumnWidth,
    timeAxisWidthPx: DESIGN_TOKENS.timeAxisWidth,
    timeSlotHeightPx: DESIGN_TOKENS.timeSlotHeight,
    widthPx,
  }
}
