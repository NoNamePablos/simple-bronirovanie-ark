import type { BookingLoadingStatus, BookingSchedule, BookingStore } from './booking.types'
import { defineStore } from 'pinia'
import { computed, ref, shallowRef } from 'vue'
import { bookingService } from '../service/bookingService'
import { BOOKING_STORE_ID } from './booking.constants'

const getInitialSelectedDay = (schedule: BookingSchedule): string => {
  return schedule.availableDays.some((day): boolean => day.id === schedule.currentDayId)
    ? schedule.currentDayId
    : schedule.availableDays[0]?.id ?? ''
}

const getInitialSelectedZoneIds = (schedule: BookingSchedule): string[] => {
  const defaultZoneIds = schedule.zones
    .filter((zone): boolean => !zone.label.toLowerCase().includes('банкет'))
    .map((zone): string => zone.id)

  return defaultZoneIds.length ? defaultZoneIds : schedule.zones.map((zone): string => zone.id)
}

export const useBookingStore = defineStore(BOOKING_STORE_ID, (): BookingStore => {
  const status = ref<BookingLoadingStatus>('idle')
  const errorMessage = ref<null | string>(null)
  const schedule = shallowRef<BookingSchedule | null>(null)
  const selectedDayId = ref<null | string>(null)
  const selectedZoneIds = ref<string[]>([])

  const availableDays = computed<BookingSchedule['availableDays']>(() => schedule.value?.availableDays ?? [])

  const restaurant = computed<BookingSchedule['restaurant'] | null>(() => schedule.value?.restaurant ?? null)

  const zones = computed<BookingSchedule['zones']>(() => schedule.value?.zones ?? [])

  const tables = computed<BookingSchedule['tables']>(() => schedule.value?.tables ?? [])

  const visibleTables = computed<BookingSchedule['tables']>(() => {
    return tables.value.filter((table): boolean => selectedZoneIds.value.includes(table.zoneId))
  })

  const eventsForSelectedDay = computed<BookingSchedule['events']>(() => {
    if (!selectedDayId.value)
      return []

    return schedule.value?.events.filter((event): boolean => event.dayId === selectedDayId.value) ?? []
  })

  const isReady = computed<boolean>(() => status.value === 'success' && Boolean(schedule.value))

  const loadBookings = async (): Promise<void> => {
    if (status.value === 'loading')
      return

    status.value = 'loading'
    errorMessage.value = null

    try {
      const loadedSchedule = await bookingService.getBookingSchedule()

      schedule.value = loadedSchedule
      selectedDayId.value = getInitialSelectedDay(loadedSchedule)
      selectedZoneIds.value = getInitialSelectedZoneIds(loadedSchedule)
      status.value = 'success'
    }
    catch (error) {
      status.value = 'error'
      errorMessage.value = error instanceof Error ? error.message : 'Не удалось загрузить расписание'
    }
  }

  const selectDay = (dayId: string): void => {
    selectedDayId.value = dayId
  }

  const toggleZone = (zoneId: string): void => {
    selectedZoneIds.value = selectedZoneIds.value.includes(zoneId)
      ? selectedZoneIds.value.filter((selectedZoneId): boolean => selectedZoneId !== zoneId)
      : [...selectedZoneIds.value, zoneId]
  }

  return {
    availableDays,
    errorMessage,
    eventsForSelectedDay,
    isReady,
    loadBookings,
    restaurant,
    schedule,
    selectDay,
    selectedDayId,
    selectedZoneIds,
    status,
    tables,
    toggleZone,
    visibleTables,
    zones,
  }
})
