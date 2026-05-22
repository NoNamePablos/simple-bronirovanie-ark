export interface BookingRestaurantDto {
  closing_time: string
  id: number
  opening_time: string
  restaurant_name: string
  timezone: string
}

export interface BookingOrderDto {
  end_time: string
  id: string
  start_time: string
  status: string
}

export interface BookingReservationDto {
  end_time: string
  id: number
  name_for_reservation: string
  num_people: number
  phone_number: string
  seating_time: string
  status: string
}

export interface BookingTableDto {
  capacity: number
  id: string
  number: string
  orders: BookingOrderDto[]
  reservations: BookingReservationDto[]
  zone: string
}

export interface BookingResponseDto {
  available_days: string[]
  current_day: string
  restaurant: BookingRestaurantDto
  tables: BookingTableDto[]
}
