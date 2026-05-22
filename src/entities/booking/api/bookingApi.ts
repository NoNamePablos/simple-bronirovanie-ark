import type { BookingResponseDto } from './booking.dto'
import { httpClient } from '@/shared/api'
import { BOOKING_API_URL } from '../model/booking.constants'

export const bookingApi = {
  fetchBookings: (): Promise<BookingResponseDto> => httpClient.get<BookingResponseDto>(BOOKING_API_URL),
}
