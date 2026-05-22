import type { BookingSchedule } from '../model/booking.types'
import { bookingApi } from '../api/bookingApi'
import { normalizeBookingSchedule } from '../lib/normalizeBooking'

export const bookingService = {
  getBookingSchedule: async (): Promise<BookingSchedule> => {
    const dto = await bookingApi.fetchBookings()

    return normalizeBookingSchedule(dto)
  },
}
