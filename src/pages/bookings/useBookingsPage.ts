import type { ComputedRef, Ref } from 'vue'
import type { DateSwitcherItem } from '@/features/date-switcher'
import type { ZoneFilterItem } from '@/features/zone-filter'
import type { AppTheme } from '@/shared/lib/theme'
import type {
  ReservationScheduleCurrentTime,
  ReservationScheduleModel,
  ReservationScheduleScaleConfig,
  ReservationScheduleSelection,
} from '@/widgets/reservation-schedule'
import { storeToRefs } from 'pinia'
import { computed, onMounted, ref } from 'vue'
import { useBookingStore } from '@/entities/booking'
import { useAppTheme } from '@/shared/lib/theme'
import {
  getScheduleScaleConfig,
  SCHEDULE_DEFAULT_SCALE_INDEX,
  SCHEDULE_MAX_SCALE_INDEX,
  SCHEDULE_MIN_SCALE_INDEX,
  useScheduleController,
} from '@/widgets/reservation-schedule'

interface BookingsPageController {
  currentTheme: ComputedRef<AppTheme>
  dates: ComputedRef<DateSwitcherItem[]>
  errorMessage: Ref<null | string>
  hasVisibleColumns: ComputedRef<boolean>
  isError: ComputedRef<boolean>
  isLoading: ComputedRef<boolean>
  isSearchEmpty: ComputedRef<boolean>
  isSuccess: ComputedRef<boolean>
  restaurantName: ComputedRef<string>
  scheduleCurrentTime: ComputedRef<ReservationScheduleCurrentTime | undefined>
  scheduleModel: ComputedRef<ReservationScheduleModel>
  scheduleSelection: Ref<null | ReservationScheduleSelection>
  scheduleScaleDecreaseDisabled: ComputedRef<boolean>
  scheduleScaleIncreaseDisabled: ComputedRef<boolean>
  searchValue: Ref<string>
  decreaseScheduleScale: () => void
  increaseScheduleScale: () => void
  selectDate: (id: string) => void
  selectedDateId: ComputedRef<string>
  selectedZoneIds: Ref<string[]>
  toggleZone: (id: string) => void
  toggleTheme: () => void
  createReservationFromSelection: (selection: ReservationScheduleSelection) => void
  updateScheduleSelection: (selection: null | ReservationScheduleSelection) => void
  updateSearch: (value: string) => void
  zones: ComputedRef<ZoneFilterItem[]>
}

const getDateSubtitle = (date: DateSwitcherItem, currentDayId: string | undefined, currentDayIndex: number, index: number): string => {
  if (date.id === currentDayId)
    return 'сегодня'

  if (currentDayIndex >= 0 && index === currentDayIndex + 1)
    return 'завтра'

  return date.weekday
}

export const useBookingsPage = (): BookingsPageController => {
  const bookingStore = useBookingStore()
  const { currentTheme, toggleTheme } = useAppTheme()
  const {
    availableDays,
    errorMessage,
    eventsForSelectedDay,
    restaurant,
    schedule,
    selectedDayId,
    selectedZoneIds,
    status,
    visibleTables,
    zones: storeZones,
  } = storeToRefs(bookingStore)

  const searchValue = ref<string>('')
  const scheduleSelection = ref<null | ReservationScheduleSelection>(null)
  const scheduleScaleIndex = ref<number>(SCHEDULE_DEFAULT_SCALE_INDEX)

  onMounted((): void => {
    void bookingStore.loadBookings()
  })

  const currentDayId = computed<string | undefined>(() => schedule.value?.currentDayId)

  const dates = computed<DateSwitcherItem[]>(() => {
    const currentDayIndex = availableDays.value.findIndex((date): boolean => date.id === currentDayId.value)

    return availableDays.value.map((date, index): DateSwitcherItem => ({
      ...date,
      weekday: getDateSubtitle(date, currentDayId.value, currentDayIndex, index),
    }))
  })

  const zones = computed<ZoneFilterItem[]>(() => storeZones.value)

  const selectedDateId = computed<string>(() => selectedDayId.value ?? '')

  const isLoading = computed<boolean>(() => status.value === 'loading')

  const isError = computed<boolean>(() => status.value === 'error')

  const isSuccess = computed<boolean>(() => status.value === 'success')

  const restaurantName = computed<string>(() => restaurant.value?.name ?? '')

  const scheduleScale = computed<ReservationScheduleScaleConfig>(() => getScheduleScaleConfig(scheduleScaleIndex.value))

  const { currentTime: scheduleCurrentTime, model: scheduleModel } = useScheduleController({
    currentDayId,
    events: eventsForSelectedDay,
    restaurant,
    scale: scheduleScale,
    searchValue,
    selectedDayId: selectedDateId,
    tables: visibleTables,
  })

  const hasVisibleColumns = computed<boolean>(() => scheduleModel.value.columns.length > 0)

  const hasVisibleEvents = computed<boolean>(() => scheduleModel.value.events.length > 0)

  const isSearchEmpty = computed<boolean>(() => {
    return isSuccess.value && hasVisibleColumns.value && Boolean(searchValue.value.trim()) && !hasVisibleEvents.value
  })

  const scheduleScaleDecreaseDisabled = computed<boolean>(() => scheduleScaleIndex.value <= SCHEDULE_MIN_SCALE_INDEX)

  const scheduleScaleIncreaseDisabled = computed<boolean>(() => scheduleScaleIndex.value >= SCHEDULE_MAX_SCALE_INDEX)

  const selectDate = (id: string): void => {
    scheduleSelection.value = null
    bookingStore.selectDay(id)
  }

  const toggleZone = (id: string): void => {
    scheduleSelection.value = null
    bookingStore.toggleZone(id)
  }

  const updateSearch = (value: string): void => {
    searchValue.value = value
  }

  const decreaseScheduleScale = (): void => {
    scheduleScaleIndex.value = Math.max(SCHEDULE_MIN_SCALE_INDEX, scheduleScaleIndex.value - 1)
  }

  const increaseScheduleScale = (): void => {
    scheduleScaleIndex.value = Math.min(SCHEDULE_MAX_SCALE_INDEX, scheduleScaleIndex.value + 1)
  }

  const updateScheduleSelection = (selection: null | ReservationScheduleSelection): void => {
    scheduleSelection.value = selection
  }

  const createReservationFromSelection = (selection: ReservationScheduleSelection): void => {
    // eslint-disable-next-line no-console
    console.log('Создание бронирования', {
      endTime: selection.endTime,
      startTime: selection.startTime,
      tableIds: selection.tableIds,
    })
  }

  return {
    createReservationFromSelection,
    currentTheme,
    dates,
    decreaseScheduleScale,
    errorMessage,
    hasVisibleColumns,
    increaseScheduleScale,
    isError,
    isLoading,
    isSearchEmpty,
    isSuccess,
    restaurantName,
    scheduleCurrentTime,
    scheduleModel,
    scheduleSelection,
    scheduleScaleDecreaseDisabled,
    scheduleScaleIncreaseDisabled,
    searchValue,
    selectDate,
    selectedDateId,
    selectedZoneIds,
    toggleTheme,
    toggleZone,
    updateScheduleSelection,
    updateSearch,
    zones,
  }
}
