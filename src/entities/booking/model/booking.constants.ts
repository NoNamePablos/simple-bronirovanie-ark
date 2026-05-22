export const BOOKING_STORE_ID = 'booking'

export const BOOKING_API_URL = 'https://hh.frontend.ark.software/api/booking'

export const BOOKING_EVENT_KIND = {
  BANQUET: 'banquet',
  BOOKING: 'booking',
  ORDER: 'order',
  QUEUE: 'queue',
} as const

export const BOOKING_EVENT_SOURCE = {
  ORDER: 'order',
  RESERVATION: 'reservation',
} as const

export const BOOKING_ORDER_STATUS = {
  BANQUET: 'Banquet',
  BILL: 'Bill',
  CLOSED: 'Closed',
  NEW: 'New',
} as const

export const BOOKING_RESERVATION_QUEUE_STATUS = 'Живая очередь'
