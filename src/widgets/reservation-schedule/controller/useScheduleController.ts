import type { ComputedRef, Ref } from 'vue'
import type { ReservationScheduleColumn, ReservationScheduleModel, ReservationScheduleScaleConfig } from '../model/reservationSchedule.types'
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
  /** Выбранный день из API, нужен для показа live-линии только на текущей дате. */
  currentDayId: ComputedRef<string | undefined>
  /** Уже отфильтрованные по выбранной дате доменные события. */
  events: ComputedRef<BookingEvent[]>
  /** Данные ресторана: рабочие часы и timezone управляют временной шкалой. */
  restaurant: ComputedRef<BookingRestaurant | null>
  /** Текущий масштаб таблицы, влияет на ширину колонок и высоту временных слотов. */
  scale: ComputedRef<ReservationScheduleScaleConfig>
  /** Поисковая строка применяется на уровне view-model, не меняя исходные данные store. */
  searchValue: Ref<string>
  selectedDayId: ComputedRef<string>
  /** Видимые столы после фильтра по зонам. */
  tables: ComputedRef<BookingTable[]>
}

export interface UseScheduleControllerReturn {
  /** Полная view-model для отрисовки таблицы расписания. */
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

/**
 * Controller виджета расписания собирает стабильную view-model из доменных данных:
 * шкалу времени, колонки, события с геометрией, фильтрацию и live-линию текущего времени.
 */
export const useScheduleController = (params: UseScheduleControllerParams): UseScheduleControllerReturn => {
  const columns = computed<ReservationScheduleColumn[]>(() => mapTablesToColumns(params.tables.value))
  const currentDate = useNow({
    interval: SCHEDULE_CURRENT_TIME_UPDATE_INTERVAL_MS,
  })

  const model = computed<ReservationScheduleModel>(() => {
    if (!params.restaurant.value)
      return createEmptyScheduleModel()

    const scale = params.scale.value
    const pixelsPerMinute = getSchedulePixelsPerMinute(scale)
    const timeSlots = buildTimeScale(params.restaurant.value.openingTime, params.restaurant.value.closingTime)
    const visibleTableIds = new Set<string>(params.tables.value.map((table): string => table.id))
    const filteredEvents = filterScheduleEvents(params.events.value, visibleTableIds, params.searchValue.value)
    const grid = createScheduleGrid(columns.value.length, timeSlots.length, scale)

    return {
      columns: columns.value,
      currentTime: getCurrentTimeState({
        currentDate: currentDate.value,
        currentDayId: params.currentDayId.value,
        pixelsPerMinute,
        restaurant: params.restaurant.value,
        selectedDayId: params.selectedDayId.value,
      }),
      events: placeScheduleEvents(filteredEvents, columns.value, params.restaurant.value.openingTime, scale),
      grid,
      timeSlots,
    }
  })

  return {
    model,
  }
}
