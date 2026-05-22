import type { BookingEvent } from '@/entities/booking'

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

export const filterScheduleEvents = (events: BookingEvent[], visibleTableIds: Set<string>, query: string): BookingEvent[] => {
  const normalizedQuery = query.trim().toLowerCase()

  return events.filter((event): boolean => visibleTableIds.has(event.tableId) && matchesSearchQuery(event, normalizedQuery))
}
