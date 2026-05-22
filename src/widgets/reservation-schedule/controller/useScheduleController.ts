import type { ComputedRef, Ref } from 'vue'
import type { ReservationScheduleColumn, ReservationScheduleModel } from '../model/reservationSchedule.types'
import type { BookingEvent, BookingRestaurant, BookingTable } from '@/entities/booking'
import { computed } from 'vue'
import { buildTimeScale } from '../lib/buildTimeScale'
import { createScheduleGrid } from '../lib/createScheduleGrid'
import { filterScheduleEvents } from '../lib/filterScheduleEvents'
import { getCurrentTimeOffset, placeScheduleEvents } from '../strategies'

export interface UseScheduleControllerParams {
  currentDayId: ComputedRef<string | undefined>
  events: ComputedRef<BookingEvent[]>
  restaurant: ComputedRef<BookingRestaurant | null>
  searchValue: Ref<string>
  selectedDayId: ComputedRef<string>
  tables: ComputedRef<BookingTable[]>
}

export interface UseScheduleControllerReturn {
  model: ComputedRef<ReservationScheduleModel>
}

const createEmptyScheduleModel = (): ReservationScheduleModel => {
  const grid = createScheduleGrid(0, 0)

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

/**
 * Controller виджета расписания собирает view-model из доменных данных:
 * шкалу времени, колонки, события с геометрией и линию текущего времени.
 */
export const useScheduleController = (params: UseScheduleControllerParams): UseScheduleControllerReturn => {
  const columns = computed<ReservationScheduleColumn[]>(() => mapTablesToColumns(params.tables.value))

  const model = computed<ReservationScheduleModel>(() => {
    if (!params.restaurant.value)
      return createEmptyScheduleModel()

    const timeSlots = buildTimeScale(params.restaurant.value.openingTime, params.restaurant.value.closingTime)
    const visibleTableIds = new Set<string>(params.tables.value.map((table): string => table.id))
    const filteredEvents = filterScheduleEvents(params.events.value, visibleTableIds, params.searchValue.value)
    const grid = createScheduleGrid(columns.value.length, timeSlots.length)

    return {
      columns: columns.value,
      currentTimeOffsetPx: getCurrentTimeOffset({
        currentDayId: params.currentDayId.value,
        restaurant: params.restaurant.value,
        selectedDayId: params.selectedDayId.value,
      }),
      events: placeScheduleEvents(filteredEvents, columns.value, params.restaurant.value.openingTime),
      grid,
      timeSlots,
    }
  })

  return {
    model,
  }
}
