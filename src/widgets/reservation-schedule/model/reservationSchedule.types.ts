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

export interface ReservationScheduleScaleConfig {
  id: string
  minEventHeightPx: number
  tableColumnWidthPx: number
  timeSlotHeightPx: number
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

export interface ReservationScheduleCurrentTime {
  label: string
  offsetPx: number
}

export interface ReservationScheduleSelection {
  endMinutes: number
  endTime: string
  startMinutes: number
  startTime: string
  tableIds: string[]
  tableLabels: string[]
}

export interface ReservationScheduleModel {
  columns: ReservationScheduleColumn[]
  events: ReservationScheduleEvent[]
  grid: ReservationScheduleGrid
  timeSlots: ReservationScheduleTimeSlot[]
}

export interface ReservationScheduleProps {
  decreaseScaleDisabled?: boolean
  currentTime?: ReservationScheduleCurrentTime
  increaseScaleDisabled?: boolean
  model: ReservationScheduleModel
  selection?: null | ReservationScheduleSelection
  showScaleControl?: boolean
}

export interface ReservationScheduleEmits {
  createReservation: [selection: ReservationScheduleSelection]
  decreaseScale: []
  increaseScale: []
  updateSelection: [selection: null | ReservationScheduleSelection]
}
