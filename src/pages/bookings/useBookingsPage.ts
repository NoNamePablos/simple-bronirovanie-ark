import type { ComputedRef, Ref } from 'vue'
import type { BookingEvent, BookingEventKind } from '@/entities/booking'
import type { DateSwitcherItem } from '@/features/date-switcher'
import type { ZoneFilterItem } from '@/features/zone-filter'
import type { AppBadgeAppearance } from '@/shared/ui'
import type {
  ReservationScheduleColumn,
  ReservationScheduleEvent,
  ReservationScheduleTimeSlot,
} from '@/widgets/reservation-schedule'
import { storeToRefs } from 'pinia'
import { computed, onMounted, ref } from 'vue'
import { BOOKING_EVENT_KIND, BOOKING_ORDER_STATUS, useBookingStore } from '@/entities/booking'
import { DESIGN_TOKENS } from '@/shared/config/designTokens'
import {
  formatIsoTimeRange,
  formatMinutesAsTime,
  getCurrentMinutesInTimezone,
  getMinutesFromTime,
} from '@/shared/lib/time'

interface BookingsPageController {
  currentTimeOffsetPx: ComputedRef<number | undefined>
  dates: ComputedRef<DateSwitcherItem[]>
  decreaseScale: () => void
  errorMessage: Ref<null | string>
  increaseScale: () => void
  isError: ComputedRef<boolean>
  isLoading: ComputedRef<boolean>
  restaurantName: ComputedRef<string>
  scaleLabel: ComputedRef<string>
  scheduleColumns: ComputedRef<ReservationScheduleColumn[]>
  scheduleEvents: ComputedRef<ReservationScheduleEvent[]>
  searchValue: Ref<string>
  selectDate: (id: string) => void
  selectedDateId: ComputedRef<string>
  selectedZoneIds: Ref<string[]>
  timeSlots: ComputedRef<ReservationScheduleTimeSlot[]>
  toggleZone: (id: string) => void
  updateSearch: (value: string) => void
  zones: ComputedRef<ZoneFilterItem[]>
}

const MIN_SCALE = 80
const MAX_SCALE = 140
const SCALE_STEP = 10
const SLOT_MINUTES = 30
const PIXELS_PER_MINUTE = DESIGN_TOKENS.timeSlotHeight / SLOT_MINUTES

const EVENT_BADGE_APPEARANCE_BY_KIND: Record<BookingEventKind, AppBadgeAppearance> = {
  [BOOKING_EVENT_KIND.BANQUET]: 'neutral',
  [BOOKING_EVENT_KIND.BOOKING]: 'primary',
  [BOOKING_EVENT_KIND.ORDER]: 'neutral',
  [BOOKING_EVENT_KIND.QUEUE]: 'primary-reserve',
}

const createTimeSlots = (openingTime: string, closingTime: string): ReservationScheduleTimeSlot[] => {
  const openingMinutes = getMinutesFromTime(openingTime)
  const closingMinutes = getMinutesFromTime(closingTime)
  const slots: ReservationScheduleTimeSlot[] = []

  for (let minutes = openingMinutes; minutes <= closingMinutes; minutes += SLOT_MINUTES) {
    slots.push({
      id: formatMinutesAsTime(minutes),
      label: formatMinutesAsTime(minutes),
    })
  }

  return slots
}

const getBadgeAppearance = (event: BookingEvent): AppBadgeAppearance => {
  if (event.status === BOOKING_ORDER_STATUS.BILL)
    return 'success'

  return EVENT_BADGE_APPEARANCE_BY_KIND[event.kind]
}

const getEventTopPx = (event: BookingEvent, openingTime: string): number => {
  const openingMinutes = getMinutesFromTime(openingTime)

  return Math.max(event.startMinutes - openingMinutes, 0) * PIXELS_PER_MINUTE
}

const getEventHeightPx = (event: BookingEvent): number => {
  if (event.isInvalidRange)
    return DESIGN_TOKENS.minEventHeight

  return Math.max((event.endMinutes - event.startMinutes) * PIXELS_PER_MINUTE, DESIGN_TOKENS.minEventHeight)
}

const getDisplayPhone = (phone?: string): string | undefined => {
  if (!phone)
    return undefined

  return phone.slice(-4)
}

const matchesSearchQuery = (event: BookingEvent, query: string): boolean => {
  if (!query)
    return true

  const values: Array<string | undefined> = [
    event.badge,
    event.guestName,
    event.phone,
    event.sourceId,
    event.status,
    event.title,
  ]

  return values.some((value): boolean => value?.toLowerCase().includes(query) ?? false)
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
  const scheduleScale = ref<number>(100)

  onMounted((): void => {
    void bookingStore.loadBookings()
  })

  const dates = computed<DateSwitcherItem[]>(() => availableDays.value)

  const zones = computed<ZoneFilterItem[]>(() => storeZones.value)

  const selectedDateId = computed<string>(() => selectedDayId.value ?? '')

  const isLoading = computed<boolean>(() => status.value === 'loading')

  const isError = computed<boolean>(() => status.value === 'error')

  const restaurantName = computed<string>(() => restaurant.value?.name ?? 'Ресторан')

  const scheduleColumns = computed<ReservationScheduleColumn[]>(() => {
    return visibleTables.value.map((table): ReservationScheduleColumn => ({
      capacity: table.capacity,
      id: table.id,
      label: table.number,
      zoneId: table.zoneId,
    }))
  })

  const timeSlots = computed<ReservationScheduleTimeSlot[]>(() => {
    if (!restaurant.value)
      return []

    return createTimeSlots(restaurant.value.openingTime, restaurant.value.closingTime)
  })

  const scheduleEvents = computed<ReservationScheduleEvent[]>(() => {
    if (!restaurant.value)
      return []

    const visibleTableIds = new Set<string>(visibleTables.value.map((table): string => table.id))
    const query = searchValue.value.trim().toLowerCase()

    return eventsForSelectedDay.value
      .filter((event): boolean => visibleTableIds.has(event.tableId) && matchesSearchQuery(event, query))
      .map((event): ReservationScheduleEvent => ({
        badge: event.badge,
        badgeAppearance: getBadgeAppearance(event),
        eventNumber: event.source === 'reservation' ? `№${event.sourceId}` : undefined,
        guestName: event.guestName,
        heightPx: getEventHeightPx(event),
        id: event.id,
        peopleCount: event.peopleCount ? `${event.peopleCount}чел` : undefined,
        phone: getDisplayPhone(event.phone),
        tableId: event.tableId,
        time: formatIsoTimeRange(event.startTime, event.endTime),
        title: event.title,
        topPx: getEventTopPx(event, restaurant.value.openingTime),
        type: event.kind,
      }))
  })

  const currentTimeOffsetPx = computed<number | undefined>(() => {
    if (!restaurant.value || !schedule.value || selectedDateId.value !== schedule.value.currentDayId)
      return undefined

    const currentMinutes = getCurrentMinutesInTimezone(restaurant.value.timezone)
    const openingMinutes = getMinutesFromTime(restaurant.value.openingTime)
    const closingMinutes = getMinutesFromTime(restaurant.value.closingTime)

    if (currentMinutes < openingMinutes || currentMinutes > closingMinutes)
      return undefined

    return (currentMinutes - openingMinutes) * PIXELS_PER_MINUTE
  })

  const scaleLabel = computed<string>(() => `${scheduleScale.value}%`)

  const selectDate = (id: string): void => {
    bookingStore.selectDay(id)
  }

  const toggleZone = (id: string): void => {
    bookingStore.toggleZone(id)
  }

  const updateSearch = (value: string): void => {
    searchValue.value = value
  }

  const decreaseScale = (): void => {
    scheduleScale.value = Math.max(MIN_SCALE, scheduleScale.value - SCALE_STEP)
  }

  const increaseScale = (): void => {
    scheduleScale.value = Math.min(MAX_SCALE, scheduleScale.value + SCALE_STEP)
  }

  return {
    currentTimeOffsetPx,
    dates,
    decreaseScale,
    errorMessage,
    increaseScale,
    isError,
    isLoading,
    restaurantName,
    scaleLabel,
    scheduleColumns,
    scheduleEvents,
    searchValue,
    selectDate,
    selectedDateId,
    selectedZoneIds,
    timeSlots,
    toggleZone,
    updateSearch,
    zones,
  }
}
