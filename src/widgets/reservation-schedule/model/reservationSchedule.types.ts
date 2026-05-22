import type { AppEventCardProps } from '@/shared/ui'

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
  tableId: string
  topPx: number
}

export interface ReservationScheduleProps {
  columns: ReservationScheduleColumn[]
  currentTimeOffsetPx?: number
  events: ReservationScheduleEvent[]
  scaleLabel?: string
  timeSlots: ReservationScheduleTimeSlot[]
}

export interface ReservationScheduleEmits {
  decreaseScale: []
  increaseScale: []
}
