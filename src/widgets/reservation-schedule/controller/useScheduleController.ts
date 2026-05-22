import type { ComputedRef, Ref } from 'vue'
import type {
  ReservationScheduleColumn,
  ReservationScheduleCurrentTime,
  ReservationScheduleModel,
  ReservationScheduleScaleConfig,
} from '../model/reservationSchedule.types'
import type { BookingEvent, BookingRestaurant, BookingTable } from '@/entities/booking'
import { useNow } from '@vueuse/core'
import { computed } from 'vue'
import { buildTimeScale } from '../lib/buildTimeScale'
import { createScheduleGrid } from '../lib/createScheduleGrid'
import { filterScheduleEvents } from '../lib/filterScheduleEvents'
import {
  getSchedulePixelsPerMinute,
  getScheduleScaleConfig,
  SCHEDULE_CURRENT_TIME_UPDATE_INTERVAL_MS,
  SCHEDULE_DEFAULT_SCALE_INDEX,
} from '../model/schedule.constants'
import { getCurrentTimeState, placeScheduleEvents } from '../strategies'

export interface UseScheduleControllerParams {
  currentDayId: ComputedRef<string | undefined>
  events: ComputedRef<BookingEvent[]>
  restaurant: ComputedRef<BookingRestaurant | null>
  scale: ComputedRef<ReservationScheduleScaleConfig>
  searchValue: Ref<string>
  selectedDayId: ComputedRef<string>
  tables: ComputedRef<BookingTable[]>
}

export interface UseScheduleControllerReturn {
  currentTime: ComputedRef<ReservationScheduleCurrentTime | undefined>
  model: ComputedRef<ReservationScheduleModel>
}

const createEmptyScheduleModel = (): ReservationScheduleModel => {
  const grid = createScheduleGrid(0, 0, getScheduleScaleConfig(SCHEDULE_DEFAULT_SCALE_INDEX))

  return {
    columns: [],
    events: [],
    grid,
    timeSlots: [],
  }
}

const mapTablesToColumns = (tables: BookingTable[]): ReservationScheduleColumn[] => {
  return tables.map((table): ReservationScheduleColumn => ({
    capacity: table.capacity,
    id: table.id,
    label: table.number,
    zoneId: table.zoneId,
  }))
}

export const useScheduleController = (params: UseScheduleControllerParams): UseScheduleControllerReturn => {
  const columns = computed<ReservationScheduleColumn[]>(() => mapTablesToColumns(params.tables.value))
  const currentDate = useNow({
    interval: SCHEDULE_CURRENT_TIME_UPDATE_INTERVAL_MS,
  })

  const pixelsPerMinute = computed<number>(() => getSchedulePixelsPerMinute(params.scale.value))

  const model = computed<ReservationScheduleModel>(() => {
    if (!params.restaurant.value)
      return createEmptyScheduleModel()

    const scale = params.scale.value
    const timeSlots = buildTimeScale(params.restaurant.value.openingTime, params.restaurant.value.closingTime)
    const visibleTableIds = new Set<string>(params.tables.value.map((table): string => table.id))
    const filteredEvents = filterScheduleEvents(params.events.value, visibleTableIds, params.searchValue.value)
    const grid = createScheduleGrid(columns.value.length, timeSlots.length, scale)

    return {
      columns: columns.value,
      events: placeScheduleEvents(filteredEvents, columns.value, params.restaurant.value.openingTime, scale),
      grid,
      timeSlots,
    }
  })

  const currentTime = computed<ReservationScheduleCurrentTime | undefined>(() => {
    if (!params.restaurant.value)
      return undefined

    return getCurrentTimeState({
      currentDate: currentDate.value,
      currentDayId: params.currentDayId.value,
      pixelsPerMinute: pixelsPerMinute.value,
      restaurant: params.restaurant.value,
      selectedDayId: params.selectedDayId.value,
    })
  })

  return {
    currentTime,
    model,
  }
}
