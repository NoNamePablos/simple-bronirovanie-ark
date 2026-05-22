import type { BookingOrderDto, BookingReservationDto, BookingResponseDto, BookingTableDto } from '../api/booking.dto'
import type {
  BookingEvent,
  BookingRestaurant,
  BookingSchedule,
  BookingTable,
  BookingZone,
} from '../model/booking.types'
import { formatDayMonth, formatWeekday } from '@/shared/lib/date'
import {
  getDateKeyFromIso,
  getMinutesFromIso,
} from '@/shared/lib/time'
import {
  BOOKING_EVENT_KIND,
  BOOKING_EVENT_SOURCE,
  BOOKING_ORDER_STATUS,
  BOOKING_RESERVATION_QUEUE_STATUS,
} from '../model/booking.constants'

const ORDER_BADGE_BY_STATUS: Record<string, string> = {
  [BOOKING_ORDER_STATUS.BANQUET]: 'Банкет',
  [BOOKING_ORDER_STATUS.BILL]: 'Пречек',
  [BOOKING_ORDER_STATUS.CLOSED]: 'Закрытый',
  [BOOKING_ORDER_STATUS.NEW]: 'Новый',
}

const normalizeRestaurant = (dto: BookingResponseDto): BookingRestaurant => ({
  closingTime: dto.restaurant.closing_time,
  id: dto.restaurant.id,
  name: dto.restaurant.restaurant_name,
  openingTime: dto.restaurant.opening_time,
  timezone: dto.restaurant.timezone,
})

const normalizeTables = (tables: BookingTableDto[]): BookingTable[] => {
  return tables.map((table): BookingTable => ({
    capacity: table.capacity,
    id: table.id,
    number: table.number,
    zoneId: table.zone,
  }))
}

const normalizeZones = (tables: BookingTableDto[]): BookingZone[] => {
  const zoneLabels = Array.from(new Set<string>(tables.map((table): string => table.zone)))

  return zoneLabels.map((zone): BookingZone => ({
    id: zone,
    label: zone,
  }))
}

const normalizeOrderEvent = (order: BookingOrderDto, table: BookingTableDto): BookingEvent => {
  const isBanquet = order.status === BOOKING_ORDER_STATUS.BANQUET
  const startMinutes = getMinutesFromIso(order.start_time)
  const endMinutes = getMinutesFromIso(order.end_time)

  return {
    badge: ORDER_BADGE_BY_STATUS[order.status] ?? order.status,
    dayId: getDateKeyFromIso(order.start_time),
    endMinutes,
    endTime: order.end_time,
    id: `${BOOKING_EVENT_SOURCE.ORDER}-${order.id}`,
    isInvalidRange: endMinutes <= startMinutes,
    kind: isBanquet ? BOOKING_EVENT_KIND.BANQUET : BOOKING_EVENT_KIND.ORDER,
    source: BOOKING_EVENT_SOURCE.ORDER,
    sourceId: order.id,
    startMinutes,
    startTime: order.start_time,
    status: order.status,
    tableId: table.id,
    title: isBanquet ? 'Банкет' : 'Заказ',
  }
}

const normalizeReservationEvent = (reservation: BookingReservationDto, table: BookingTableDto): BookingEvent => {
  const isQueue = reservation.status === BOOKING_RESERVATION_QUEUE_STATUS
  const startMinutes = getMinutesFromIso(reservation.seating_time)
  const endMinutes = getMinutesFromIso(reservation.end_time)

  return {
    badge: reservation.status,
    dayId: getDateKeyFromIso(reservation.seating_time),
    endMinutes,
    endTime: reservation.end_time,
    guestName: reservation.name_for_reservation,
    id: `${BOOKING_EVENT_SOURCE.RESERVATION}-${reservation.id}`,
    isInvalidRange: endMinutes <= startMinutes,
    kind: isQueue ? BOOKING_EVENT_KIND.QUEUE : BOOKING_EVENT_KIND.BOOKING,
    peopleCount: reservation.num_people,
    phone: reservation.phone_number,
    source: BOOKING_EVENT_SOURCE.RESERVATION,
    sourceId: String(reservation.id),
    startMinutes,
    startTime: reservation.seating_time,
    status: reservation.status,
    tableId: table.id,
    title: isQueue ? 'Очередь' : 'Бронь',
  }
}

const normalizeEvents = (tables: BookingTableDto[]): BookingEvent[] => {
  return tables.flatMap((table): BookingEvent[] => [
    ...table.orders.map((order): BookingEvent => normalizeOrderEvent(order, table)),
    ...table.reservations.map((reservation): BookingEvent => normalizeReservationEvent(reservation, table)),
  ])
}

/**
 * Превращает внешний API-ответ в доменную модель модуля.
 * После этого слоя компоненты не работают с DTO-полями вроде `start_time`.
 */
export const normalizeBookingSchedule = (dto: BookingResponseDto): BookingSchedule => ({
  availableDays: dto.available_days.map((day): BookingSchedule['availableDays'][number] => ({
    date: formatDayMonth(day),
    id: day,
    weekday: formatWeekday(day),
  })),
  currentDayId: dto.current_day,
  events: normalizeEvents(dto.tables),
  restaurant: normalizeRestaurant(dto),
  tables: normalizeTables(dto.tables),
  zones: normalizeZones(dto.tables),
})
