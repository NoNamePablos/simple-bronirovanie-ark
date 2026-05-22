import type { ReservationScheduleColumn, ReservationScheduleEvent, ReservationScheduleScaleConfig } from '../model/reservationSchedule.types'
import type { BookingEvent } from '@/entities/booking'
import { DESIGN_TOKENS } from '@/shared/config/designTokens'
import { getMinutesFromTime } from '@/shared/lib/time'
import { getSchedulePixelsPerMinute, SCHEDULE_EVENT_GAP, SCHEDULE_INTERSECTION_WINDOW_MINUTES } from '../model/schedule.constants'
import { getEventCardProps } from './eventAppearance.strategy'
import { getHiddenContentState } from './hiddenContent.strategy'
import { getEventRange } from './invalidRange.strategy'

interface EventPlacementDraft {
  depth: number
  event: BookingEvent
  leftPx: number
  widthPx: number
  zIndex: number
}

interface PlacementFrame {
  depth: number
  leftPx: number
  widthPx: number
}

interface DirectLane {
  children: BookingEvent[]
  endMinutes: number
  event: BookingEvent
  leftPx: number
  startMinutes: number
  widthPx: number
}

let getFrameDrafts: (events: BookingEvent[], frame: PlacementFrame) => EventPlacementDraft[]

const getPlacementEndMinutes = (event: BookingEvent): number => {
  if (event.isInvalidRange)
    return event.startMinutes + 1

  return Math.max(event.endMinutes, event.startMinutes + 1)
}

const isOverlapping = (first: BookingEvent, second: BookingEvent): boolean => {
  return first.startMinutes < getPlacementEndMinutes(second) && second.startMinutes < getPlacementEndMinutes(first)
}

/**
 * Правило наложения: событие, которое стартует внутри другого события,
 * визуально уходит следующим слоем со смещением от родительской карточки.
 */
const isStartedInsideEvent = (event: BookingEvent, parentEvent: BookingEvent): boolean => {
  return parentEvent.startMinutes < event.startMinutes && event.startMinutes < getPlacementEndMinutes(parentEvent)
}

const groupOverlappingEvents = (events: BookingEvent[]): BookingEvent[][] => {
  const sortedEvents = [...events].sort((first, second): number => {
    if (first.startMinutes !== second.startMinutes)
      return first.startMinutes - second.startMinutes

    return getPlacementEndMinutes(first) - getPlacementEndMinutes(second)
  })

  const groups: BookingEvent[][] = []
  let currentGroup: BookingEvent[] = []
  let currentGroupEndMinutes = 0

  sortedEvents.forEach((event): void => {
    if (!currentGroup.length || event.startMinutes < currentGroupEndMinutes) {
      currentGroup.push(event)
      currentGroupEndMinutes = Math.max(currentGroupEndMinutes, getPlacementEndMinutes(event))

      return
    }

    groups.push(currentGroup)
    currentGroup = [event]
    currentGroupEndMinutes = getPlacementEndMinutes(event)
  })

  if (currentGroup.length)
    groups.push(currentGroup)

  return groups
}

const getAvailableLaneIndex = (laneEndMinutes: number[], event: BookingEvent): number => {
  const lane = laneEndMinutes.findIndex((endMinutes): boolean => endMinutes <= event.startMinutes)

  return lane >= 0 ? lane : laneEndMinutes.length
}

const getEventSortPriority = (first: BookingEvent, second: BookingEvent): number => {
  if (first.startMinutes !== second.startMinutes)
    return first.startMinutes - second.startMinutes

  return getPlacementEndMinutes(second) - getPlacementEndMinutes(first)
}

const getStartDistanceMinutes = (first: BookingEvent, second: BookingEvent): number => {
  return Math.abs(first.startMinutes - second.startMinutes)
}

const isWithinIntersectionWindow = (first: BookingEvent, second: BookingEvent): boolean => {
  return getStartDistanceMinutes(first, second) <= SCHEDULE_INTERSECTION_WINDOW_MINUTES
}

/**
 * Правило пересечения: близкие старты в окне +-30 минут делят доступную ширину
 * на соседние lane, а вложенные наложения продолжают работать внутри lane.
 */
const hasCloseStartIntersection = (first: BookingEvent, second: BookingEvent): boolean => {
  return isOverlapping(first, second) && isWithinIntersectionWindow(first, second)
}

const createChildFrame = (frame: PlacementFrame): PlacementFrame => ({
  depth: frame.depth + 1,
  leftPx: frame.leftPx + SCHEDULE_EVENT_GAP,
  widthPx: Math.max(SCHEDULE_EVENT_GAP, frame.widthPx - SCHEDULE_EVENT_GAP),
})

const createEventDraft = (event: BookingEvent, frame: PlacementFrame, zIndexOffset = 0): EventPlacementDraft => ({
  depth: frame.depth,
  event,
  leftPx: frame.leftPx,
  widthPx: frame.widthPx,
  zIndex: 2 + frame.depth * 10 + zIndexOffset,
})

const hasHorizontalIntersection = (first: EventPlacementDraft, second: EventPlacementDraft): boolean => {
  const firstRightPx = first.leftPx + first.widthPx
  const secondRightPx = second.leftPx + second.widthPx

  return Math.min(firstRightPx, secondRightPx) - Math.max(first.leftPx, second.leftPx) > 0
}

const getVisibleContentHeightPx = (
  draft: EventPlacementDraft,
  drafts: EventPlacementDraft[],
  fallbackHeightPx: number,
  pixelsPerMinute: number,
): number => {
  const coveringDraft = drafts
    .filter((candidate): boolean => {
      return candidate.event.id !== draft.event.id
        && candidate.zIndex > draft.zIndex
        && isStartedInsideEvent(candidate.event, draft.event)
        && hasHorizontalIntersection(draft, candidate)
    })
    .sort((first, second): number => first.event.startMinutes - second.event.startMinutes)[0]
  const coveringStartMinutes = coveringDraft?.event.startMinutes

  if (coveringStartMinutes === undefined)
    return fallbackHeightPx

  return Math.min(
    fallbackHeightPx,
    Math.max((coveringStartMinutes - draft.event.startMinutes) * pixelsPerMinute, 0),
  )
}

const getPeerLaneDrafts = (events: BookingEvent[], frame: PlacementFrame): EventPlacementDraft[] => {
  const sortedEvents = [...events].sort(getEventSortPriority)
  const laneEndMinutes: number[] = []
  const eventLaneIndexes = new Map<string, number>()

  sortedEvents.forEach((event): void => {
    const laneIndex = getAvailableLaneIndex(laneEndMinutes, event)

    laneEndMinutes[laneIndex] = getPlacementEndMinutes(event)
    eventLaneIndexes.set(event.id, laneIndex)
  })

  const laneWidthPx = frame.widthPx / Math.max(laneEndMinutes.length, 1)

  return sortedEvents.map((event): EventPlacementDraft => {
    const laneIndex = eventLaneIndexes.get(event.id) ?? 0

    return createEventDraft(event, {
      ...frame,
      leftPx: frame.leftPx + laneIndex * laneWidthPx,
      widthPx: laneWidthPx,
    }, laneIndex)
  })
}

const getActiveLaneIndex = (directLanes: DirectLane[], event: BookingEvent): number => {
  const activeDirectLaneIndex = directLanes.findIndex((lane): boolean => {
    return lane.startMinutes < event.startMinutes && event.startMinutes < lane.endMinutes
  })

  if (activeDirectLaneIndex >= 0)
    return activeDirectLaneIndex

  let lane = 0

  while (lane < directLanes.length && directLanes[lane].endMinutes <= event.startMinutes)
    lane += 1

  return Math.min(lane, directLanes.length - 1)
}

const getRootLaneDrafts = (events: BookingEvent[], firstBatch: BookingEvent[], frame: PlacementFrame): EventPlacementDraft[] => {
  const drafts: EventPlacementDraft[] = []
  const laneWidthPx = frame.widthPx / firstBatch.length
  const directLanes: DirectLane[] = firstBatch.map((event, laneIndex): DirectLane => {
    const laneFrame: PlacementFrame = {
      ...frame,
      leftPx: frame.leftPx + laneIndex * laneWidthPx,
      widthPx: laneWidthPx,
    }

    drafts.push(createEventDraft(event, laneFrame, laneIndex))

    return {
      children: [],
      endMinutes: getPlacementEndMinutes(event),
      event,
      leftPx: laneFrame.leftPx,
      startMinutes: event.startMinutes,
      widthPx: laneFrame.widthPx,
    }
  })

  events
    .filter((event): boolean => !firstBatch.some((batchEvent): boolean => batchEvent.id === event.id))
    .sort(getEventSortPriority)
    .forEach((event): void => {
      const availableLaneIndex = directLanes.findIndex((lane): boolean => lane.endMinutes <= event.startMinutes)

      if (availableLaneIndex >= 0) {
        const lane = directLanes[availableLaneIndex]

        lane.event = event
        lane.startMinutes = event.startMinutes
        lane.endMinutes = getPlacementEndMinutes(event)
        drafts.push(createEventDraft(event, {
          ...frame,
          leftPx: lane.leftPx,
          widthPx: lane.widthPx,
        }, availableLaneIndex))

        return
      }

      directLanes[getActiveLaneIndex(directLanes, event)].children.push(event)
    })

  directLanes.forEach((lane): void => {
    if (!lane.children.length)
      return

    drafts.push(...getFrameDrafts(lane.children, {
      depth: frame.depth + 1,
      leftPx: lane.leftPx + SCHEDULE_EVENT_GAP,
      widthPx: Math.max(SCHEDULE_EVENT_GAP, lane.widthPx - SCHEDULE_EVENT_GAP),
    }))
  })

  return drafts
}

const shouldSplitRootByStartIntersection = (events: BookingEvent[], firstBatch: BookingEvent[]): boolean => {
  if (firstBatch.length > 1)
    return true

  const rootEvent = firstBatch[0]
  const nextOverlappingEvent = events
    .filter((event): boolean => event.id !== rootEvent.id && isOverlapping(rootEvent, event))
    .sort(getEventSortPriority)[0]

  if (!nextOverlappingEvent)
    return false

  return hasCloseStartIntersection(rootEvent, nextOverlappingEvent)
}

const getConnectedGroupDrafts = (events: BookingEvent[], frame: PlacementFrame): EventPlacementDraft[] => {
  const sortedEvents = [...events].sort(getEventSortPriority)
  const firstStartMinutes = sortedEvents[0]?.startMinutes

  if (firstStartMinutes === undefined)
    return []

  const firstBatch = sortedEvents.filter((event): boolean => event.startMinutes === firstStartMinutes)

  if (shouldSplitRootByStartIntersection(sortedEvents, firstBatch)) {
    return firstBatch.length > 1
      ? getRootLaneDrafts(sortedEvents, firstBatch, frame)
      : getPeerLaneDrafts(sortedEvents, frame)
  }

  const rootEvent = firstBatch[0]
  const childEvents = sortedEvents.filter((event): boolean => event.id !== rootEvent.id && isOverlapping(rootEvent, event))
  const nextEvents = sortedEvents.filter((event): boolean => event.id !== rootEvent.id && !isOverlapping(rootEvent, event))

  return [
    createEventDraft(rootEvent, frame),
    ...getFrameDrafts(childEvents, createChildFrame(frame)),
    ...getFrameDrafts(nextEvents, frame),
  ]
}

getFrameDrafts = (events: BookingEvent[], frame: PlacementFrame): EventPlacementDraft[] => {
  return groupOverlappingEvents(events)
    .flatMap((eventGroup): EventPlacementDraft[] => {
      return getConnectedGroupDrafts(eventGroup, frame)
    })
}

const mapEventsByTableId = (events: BookingEvent[]): Map<string, BookingEvent[]> => {
  const eventsByTableId = new Map<string, BookingEvent[]>()

  events.forEach((event): void => {
    const tableEvents = eventsByTableId.get(event.tableId) ?? []

    tableEvents.push(event)
    eventsByTableId.set(event.tableId, tableEvents)
  })

  return eventsByTableId
}

/**
 * Стратегия раскладки считает геометрию карточек в колонках столов.
 * Правила повторяют макет: раннее событие остается основным слоем,
 * а близкие пересечения делятся на равные lane внутри текущего слоя.
 */
export const placeScheduleEvents = (
  events: BookingEvent[],
  columns: ReservationScheduleColumn[],
  openingTime: string,
  scale: ReservationScheduleScaleConfig,
): ReservationScheduleEvent[] => {
  const openingMinutes = getMinutesFromTime(openingTime)
  const eventsByTableId = mapEventsByTableId(events)
  const pixelsPerMinute = getSchedulePixelsPerMinute(scale)

  return columns.flatMap((column, columnIndex): ReservationScheduleEvent[] => {
    const tableEvents = eventsByTableId.get(column.id) ?? []
    const columnLeftPx = DESIGN_TOKENS.timeAxisWidth + columnIndex * scale.tableColumnWidthPx
    const drafts = getFrameDrafts(tableEvents, {
      depth: 0,
      leftPx: columnLeftPx,
      widthPx: scale.tableColumnWidthPx,
    })

    return drafts.map((draft): ReservationScheduleEvent => {
      const range = getEventRange(draft.event, {
        minEventHeightPx: scale.minEventHeightPx,
        openingMinutes,
        pixelsPerMinute,
      })
      const eventCardProps = getEventCardProps(draft.event)
      const visibleContentHeightPx = getVisibleContentHeightPx(draft, drafts, range.heightPx, pixelsPerMinute)

      return {
        ...eventCardProps,
        ...getHiddenContentState({
          hasBadge: Boolean(eventCardProps.badge),
          hasEventNumber: Boolean(eventCardProps.eventNumber),
          hasPeopleCount: Boolean(eventCardProps.peopleCount),
          hasPhone: Boolean(eventCardProps.phone),
          heightPx: visibleContentHeightPx,
          widthPx: draft.widthPx,
        }),
        heightPx: range.heightPx,
        id: draft.event.id,
        leftPx: draft.leftPx,
        tableId: draft.event.tableId,
        topPx: range.topPx,
        widthPx: draft.widthPx,
        zIndex: draft.zIndex,
      }
    })
  })
}
