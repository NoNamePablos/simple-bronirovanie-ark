import type { ComputedRef, Ref } from 'vue'
import type { DateSwitcherItem } from '@/features/date-switcher'
import type { ZoneFilterItem } from '@/features/zone-filter'
import type { ReservationScheduleModel } from '@/widgets/reservation-schedule'
import { storeToRefs } from 'pinia'
import { computed, onMounted, ref } from 'vue'
import { useBookingStore } from '@/entities/booking'
import { useScheduleController } from '@/widgets/reservation-schedule'

interface BookingsPageController {
  dates: ComputedRef<DateSwitcherItem[]>
  errorMessage: Ref<null | string>
  hasVisibleColumns: ComputedRef<boolean>
  isError: ComputedRef<boolean>
  isLoading: ComputedRef<boolean>
  isSuccess: ComputedRef<boolean>
  restaurantName: ComputedRef<string>
  scheduleModel: ComputedRef<ReservationScheduleModel>
  searchValue: Ref<string>
  selectDate: (id: string) => void
  selectedDateId: ComputedRef<string>
  selectedZoneIds: Ref<string[]>
  toggleZone: (id: string) => void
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

/**
 * Page-controller связывает store, features и widgets.
 * Компонент страницы остается композитором, а расчеты props не растекаются по SFC.
 */
export const useBookingsPage = (): BookingsPageController => {
  const bookingStore = useBookingStore()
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

  const { model: scheduleModel } = useScheduleController({
    currentDayId,
    events: eventsForSelectedDay,
    restaurant,
    searchValue,
    selectedDayId: selectedDateId,
    tables: visibleTables,
  })

  const hasVisibleColumns = computed<boolean>(() => scheduleModel.value.columns.length > 0)

  const selectDate = (id: string): void => {
    bookingStore.selectDay(id)
  }

  const toggleZone = (id: string): void => {
    bookingStore.toggleZone(id)
  }

  const updateSearch = (value: string): void => {
    searchValue.value = value
  }

  return {
    dates,
    errorMessage,
    hasVisibleColumns,
    isError,
    isLoading,
    isSuccess,
    restaurantName,
    scheduleModel,
    searchValue,
    selectDate,
    selectedDateId,
    selectedZoneIds,
    toggleZone,
    updateSearch,
    zones,
  }
}
