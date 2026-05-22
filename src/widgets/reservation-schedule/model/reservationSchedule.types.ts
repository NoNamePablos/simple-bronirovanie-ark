import type { AppEventCardProps } from '@/shared/ui'

export interface ReservationScheduleGrid {
  gridTemplateColumns: string
  gridTemplateRows: string
  minHeightPx: number
  tableColumnWidthPx: number
  timeAxisWidthPx: number
  timeSlotHeightPx: number
  widthPx: number
}

export interface ReservationScheduleColumn {
  capacity?: number
  id: string
  label: string
  zoneId: string
}

export interface ReservationScheduleTimeSlot {
  id: string
  label: string
}

export interface ReservationScheduleEvent extends AppEventCardProps {
  heightPx: number
  id: string
  leftPx: number
  tableId: string
  topPx: number
  widthPx: number
  zIndex: number
}

export interface ReservationScheduleModel {
  columns: ReservationScheduleColumn[]
  currentTimeOffsetPx?: number
  events: ReservationScheduleEvent[]
  grid: ReservationScheduleGrid
  timeSlots: ReservationScheduleTimeSlot[]
}

export interface ReservationScheduleProps {
  model: ReservationScheduleModel
}
