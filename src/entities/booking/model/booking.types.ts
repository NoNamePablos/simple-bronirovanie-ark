import type { ComputedRef, Ref, ShallowRef } from 'vue'
import type { BOOKING_EVENT_KIND, BOOKING_EVENT_SOURCE } from './booking.constants'

export type BookingLoadingStatus = 'error' | 'idle' | 'loading' | 'success'

export type BookingEventKind = typeof BOOKING_EVENT_KIND[keyof typeof BOOKING_EVENT_KIND]

export type BookingEventSource = typeof BOOKING_EVENT_SOURCE[keyof typeof BOOKING_EVENT_SOURCE]

export interface BookingDay {
  date: string
  id: string
  weekday: string
}

export interface BookingRestaurant {
  closingTime: string
  id: number
  name: string
  openingTime: string
  timezone: string
}

export interface BookingZone {
  id: string
  label: string
}

export interface BookingTable {
  capacity: number
  id: string
  number: string
  zoneId: string
}

export interface BookingEvent {
  badge: string
  dayId: string
  endMinutes: number
  endTime: string
  guestName?: string
  id: string
  isInvalidRange: boolean
  kind: BookingEventKind
  peopleCount?: number
  phone?: string
  source: BookingEventSource
  sourceId: string
  startMinutes: number
  startTime: string
  status: string
  tableId: string
  title: string
}

export interface BookingSchedule {
  availableDays: BookingDay[]
  currentDayId: string
  events: BookingEvent[]
  restaurant: BookingRestaurant
  tables: BookingTable[]
  zones: BookingZone[]
}

export interface BookingStore {
  availableDays: ComputedRef<BookingDay[]>
  errorMessage: Ref<null | string>
  eventsForSelectedDay: ComputedRef<BookingEvent[]>
  isReady: ComputedRef<boolean>
  loadBookings: () => Promise<void>
  restaurant: ComputedRef<BookingRestaurant | null>
  schedule: ShallowRef<BookingSchedule | null>
  selectDay: (dayId: string) => void
  selectedDayId: Ref<null | string>
  selectedZoneIds: Ref<string[]>
  status: Ref<BookingLoadingStatus>
  tables: ComputedRef<BookingTable[]>
  toggleZone: (zoneId: string) => void
  visibleTables: ComputedRef<BookingTable[]>
  zones: ComputedRef<BookingZone[]>
}
